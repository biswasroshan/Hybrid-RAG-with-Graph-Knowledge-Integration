import { Entity, Relationship, GraphResult, KnowledgeGraph } from '../types';
import { knowledgeGraph } from '../data/mockData';

export class KnowledgeGraphService {
  private graph: KnowledgeGraph = knowledgeGraph;

  extractEntities(query: string): string[] {
    const queryLower = query.toLowerCase();
    const foundEntities: string[] = [];

    this.graph.entities.forEach(entity => {
      // Check if entity name or any alias appears in query
      const allNames = [entity.name, ...entity.aliases].map(name => name.toLowerCase());
      if (allNames.some(name => queryLower.includes(name))) {
        foundEntities.push(entity.id);
      }
    });

    return foundEntities;
  }

  traverseGraph(entityIds: string[], maxDepth: number = 2): GraphResult[] {
    const results: GraphResult[] = [];
    const visited = new Set<string>();

    entityIds.forEach(entityId => {
      if (visited.has(entityId)) return;

      const entity = this.graph.entities.find(e => e.id === entityId);
      if (!entity) return;

      const relationships = this.findRelationships(entityId, maxDepth);
      const relevanceScore = this.calculateRelevanceScore(entity, relationships);
      const path = this.buildPath(entityId, relationships);

      results.push({
        entity,
        relationships,
        relevanceScore,
        path
      });

      visited.add(entityId);
    });

    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  private findRelationships(entityId: string, maxDepth: number): Relationship[] {
    const relationships: Relationship[] = [];
    const queue: { id: string; depth: number }[] = [{ id: entityId, depth: 0 }];
    const visited = new Set<string>();

    while (queue.length > 0) {
      const { id, depth } = queue.shift()!;

      if (depth >= maxDepth || visited.has(id)) continue;
      visited.add(id);

      const directRelationships = this.graph.relationships.filter(
        rel => rel.from === id || rel.to === id
      );

      relationships.push(...directRelationships);

      // Add connected entities to queue for next depth level
      directRelationships.forEach(rel => {
        const connectedId = rel.from === id ? rel.to : rel.from;
        if (!visited.has(connectedId)) {
          queue.push({ id: connectedId, depth: depth + 1 });
        }
      });
    }

    return relationships;
  }

  private calculateRelevanceScore(entity: Entity, relationships: Relationship[]): number {
    // Base score from entity importance
    let score = 0.5;

    // Add points for number of relationships
    score += relationships.length * 0.1;

    // Add points for relationship strength
    const avgStrength = relationships.reduce((sum, rel) => sum + rel.strength, 0) / relationships.length;
    score += avgStrength * 0.4;

    return Math.min(score, 1.0);
  }

  private buildPath(startEntityId: string, relationships: Relationship[]): string[] {
    const path = [startEntityId];
    
    // Build a simple path through strongest relationships
    let currentEntity = startEntityId;
    const usedRelationships = new Set<string>();

    for (let i = 0; i < 3; i++) {
      const nextRel = relationships
        .filter(rel => 
          (rel.from === currentEntity || rel.to === currentEntity) &&
          !usedRelationships.has(rel.from + rel.to)
        )
        .sort((a, b) => b.strength - a.strength)[0];

      if (!nextRel) break;

      const nextEntity = nextRel.from === currentEntity ? nextRel.to : nextRel.from;
      path.push(nextEntity);
      usedRelationships.add(nextRel.from + nextRel.to);
      currentEntity = nextEntity;
    }

    return path;
  }

  getEntityById(id: string): Entity | undefined {
    return this.graph.entities.find(e => e.id === id);
  }

  getEntityByName(name: string): Entity | undefined {
    const nameLower = name.toLowerCase();
    return this.graph.entities.find(entity =>
      entity.name.toLowerCase() === nameLower ||
      entity.aliases.some(alias => alias.toLowerCase() === nameLower)
    );
  }
}