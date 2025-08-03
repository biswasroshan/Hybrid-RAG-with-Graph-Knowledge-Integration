import { Document, VectorResult } from '../types';
import { documents } from '../data/mockData';
import { cosineSimilarity, createEmbedding } from '../utils/similarity';

export class VectorSearchService {
  private documents: Document[] = documents;

  async search(query: string, topK: number = 5): Promise<VectorResult[]> {
    const queryEmbedding = createEmbedding(query);
    
    const results = this.documents
      .map(doc => {
        const similarity = cosineSimilarity(queryEmbedding, doc.embedding!);
        
        // Extract most relevant chunk (simplified)
        const sentences = doc.content.split('. ');
        const relevantChunk = sentences.find(sentence => 
          query.toLowerCase().split(' ').some(word => 
            sentence.toLowerCase().includes(word)
          )
        ) || sentences[0];

        return {
          document: doc,
          similarity,
          relevantChunk: relevantChunk + (relevantChunk.endsWith('.') ? '' : '.')
        };
      })
      .filter(result => result.similarity > 0.1)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK);

    return results;
  }

  async getDocumentsByIds(ids: string[]): Promise<Document[]> {
    return this.documents.filter(doc => ids.includes(doc.id));
  }
}