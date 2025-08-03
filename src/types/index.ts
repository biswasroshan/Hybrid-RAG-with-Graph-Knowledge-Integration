export interface Document {
  id: string;
  title: string;
  content: string;
  source: string;
  domain: string;
  embedding?: number[];
}

export interface Entity {
  id: string;
  name: string;
  type: 'disease' | 'treatment' | 'symptom' | 'medication' | 'condition' | 'procedure';
  description: string;
  aliases: string[];
}

export interface Relationship {
  from: string;
  to: string;
  type: 'treats' | 'causes' | 'symptom_of' | 'related_to' | 'prevents' | 'interacts_with';
  strength: number;
  description: string;
}

export interface KnowledgeGraph {
  entities: Entity[];
  relationships: Relationship[];
}

export interface VectorResult {
  document: Document;
  similarity: number;
  relevantChunk: string;
}

export interface GraphResult {
  entity: Entity;
  relationships: Relationship[];
  relevanceScore: number;
  path: string[];
}

export interface HybridResult {
  id: string;
  content: string;
  source: 'vector' | 'graph' | 'hybrid';
  confidence: number;
  sourceData: VectorResult | GraphResult | { vector: VectorResult; graph: GraphResult };
  summary: string;
}

export interface QueryResponse {
  query: string;
  results: HybridResult[];
  executionTime: number;
  vectorResultsCount: number;
  graphResultsCount: number;
  entities: string[];
}