export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function createEmbedding(text: string): number[] {
  // Simplified embedding generation for demo purposes
  // In real implementation, this would use a proper embedding model
  const words = text.toLowerCase().split(/\s+/);
  const features = [0, 0, 0, 0, 0];
  
  // Map certain keywords to embedding dimensions
  const keywordMapping: { [key: string]: number } = {
    'diabetes': 0,
    'blood': 0,
    'sugar': 0,
    'hypertension': 1,
    'pressure': 1,
    'heart': 1,
    'anxiety': 2,
    'mental': 2,
    'therapy': 2,
    'cancer': 3,
    'tumor': 3,
    'treatment': 4,
    'medication': 4,
    'drug': 4
  };

  words.forEach(word => {
    if (keywordMapping[word] !== undefined) {
      features[keywordMapping[word]] += 0.3;
    }
  });

  // Normalize
  const norm = Math.sqrt(features.reduce((sum, val) => sum + val * val, 0));
  return norm > 0 ? features.map(f => f / norm) : features;
}