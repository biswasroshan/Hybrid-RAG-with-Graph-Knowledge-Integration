import { VectorSearchService } from './vectorSearch';
import { KnowledgeGraphService } from './knowledgeGraph';
import { HybridResult, QueryResponse } from '../types';

export class HybridRAGService {
  private vectorSearch: VectorSearchService;
  private knowledgeGraph: KnowledgeGraphService;

  constructor() {
    this.vectorSearch = new VectorSearchService();
    this.knowledgeGraph = new KnowledgeGraphService();
  }

  async query(query: string): Promise<QueryResponse> {
    const startTime = Date.now();

    // Step 1: Extract entities from query
    const entities = this.knowledgeGraph.extractEntities(query);

    // Step 2: Perform vector search
    const vectorResults = await this.vectorSearch.search(query, 3);

    // Step 3: Perform graph traversal
    const graphResults = this.knowledgeGraph.traverseGraph(entities, 2);

    // Step 4: Merge and rank results
    const hybridResults = this.mergeResults(vectorResults, graphResults, query);

    const executionTime = Date.now() - startTime;

    return {
      query,
      results: hybridResults,
      executionTime,
      vectorResultsCount: vectorResults.length,
      graphResultsCount: graphResults.length,
      entities: entities.map(id => {
        const entity = this.knowledgeGraph.getEntityById(id);
        return entity ? entity.name : id;
      })
    };
  }

  private mergeResults(vectorResults: any[], graphResults: any[], query: string): HybridResult[] {
    const hybridResults: HybridResult[] = [];
    let idCounter = 1;

    // Add vector results
    vectorResults.forEach(vResult => {
      hybridResults.push({
        id: `hybrid-${idCounter++}`,
        content: vResult.relevantChunk,
        source: 'vector',
        confidence: vResult.similarity,
        sourceData: vResult,
        summary: `From document: ${vResult.document.title}`
      });
    });

    // Add graph results
    graphResults.forEach(gResult => {
      const relationshipSummary = gResult.relationships
        .slice(0, 2)
        .map(rel => `${rel.type}: ${rel.description}`)
        .join('; ');

      hybridResults.push({
        id: `hybrid-${idCounter++}`,
        content: `${gResult.entity.description}. ${relationshipSummary}`,
        source: 'graph',
        confidence: gResult.relevanceScore,
        sourceData: gResult,
        summary: `Knowledge graph: ${gResult.entity.name} and ${gResult.relationships.length} relationships`
      });
    });

    // Create hybrid results by combining vector and graph when they reference similar concepts
    const hybridCombinations = this.findHybridCombinations(vectorResults, graphResults);
    hybridCombinations.forEach(combination => {
      hybridResults.push({
        id: `hybrid-${idCounter++}`,
        content: `${combination.vector.relevantChunk} Additionally, from knowledge graph: ${combination.graph.entity.description}`,
        source: 'hybrid',
        confidence: (combination.vector.similarity + combination.graph.relevanceScore) / 2,
        sourceData: { vector: combination.vector, graph: combination.graph },
        summary: `Combined insights from ${combination.vector.document.title} and ${combination.graph.entity.name} relationships`
      });
    });

    // Sort by confidence and return top results
    return hybridResults
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 6);
  }

  private findHybridCombinations(vectorResults: any[], graphResults: any[]): any[] {
    const combinations: any[] = [];

    vectorResults.forEach(vResult => {
      graphResults.forEach(gResult => {
        // Simple overlap detection based on keywords
        const docKeywords = vResult.document.content.toLowerCase();
        const entityKeywords = [gResult.entity.name, ...gResult.entity.aliases]
          .map(name => name.toLowerCase());

        const hasOverlap = entityKeywords.some(keyword => 
          docKeywords.includes(keyword)
        );

        if (hasOverlap && combinations.length < 2) {
          combinations.push({
            vector: vResult,
            graph: gResult
          });
        }
      });
    });

    return combinations;
  }
}