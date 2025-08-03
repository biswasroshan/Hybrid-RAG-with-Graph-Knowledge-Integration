import React, { useState } from 'react';
import QueryInterface from './components/QueryInterface';
import ResultsDisplay from './components/ResultsDisplay';
import { HybridRAGService } from './services/hybridRAG';
import { QueryResponse } from './types';
import { Brain, Sparkles, Cpu, Zap } from 'lucide-react';

function App() {
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const ragService = new HybridRAGService();

  const handleQuery = async (query: string) => {
    setIsLoading(true);
    try {
      // Add artificial delay to simulate real processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      const result = await ragService.query(query);
      setResponse(result);
    } catch (error) {
      console.error('Query failed:', error);
      // Handle error state
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 py-8">

        <QueryInterface onQuery={handleQuery} isLoading={isLoading} />
        
        {(response || isLoading) && (
          <div className="mt-16">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative mb-8">
                  {/* Outer spinning ring */}
                  <div className="w-24 h-24 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                  {/* Inner spinning ring */}
                  <div className="absolute top-2 left-2 w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin animate-reverse"></div>
                  {/* Center icon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Brain className="w-8 h-8 text-blue-600 animate-pulse" />
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    AI Processing Your Query
                  </div>
                  <div className="text-gray-600 space-y-3 max-w-md">
                    <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">Performing vector search...</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      <span className="font-medium">Traversing knowledge graph...</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
                      <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                      <span className="font-medium">Merging insights...</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <ResultsDisplay response={response} />
            )}
          </div>
        )}

        <footer className="mt-20 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-200 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-sm opacity-75"></div>
                <Cpu className="relative w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Powered by Hybrid RAG Technology
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Combining the precision of vector search with the contextual depth of knowledge graphs to deliver unprecedented AI intelligence
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;