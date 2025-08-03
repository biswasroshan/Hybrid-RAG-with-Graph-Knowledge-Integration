import React, { useState } from 'react';
import { Search, Zap, Database, Network, Sparkles, Brain, ArrowRight } from 'lucide-react';

interface QueryInterfaceProps {
  onQuery: (query: string) => void;
  isLoading: boolean;
}

export default function QueryInterface({ onQuery, isLoading }: QueryInterfaceProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onQuery(query.trim());
    }
  };

  const exampleQueries = [
    "What medications treat diabetes?",
    "How is hypertension related to cardiovascular disease?",
    "What are effective treatments for anxiety disorders?",
    "Cancer prevention strategies and screening methods"
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 rounded-3xl p-12 mb-12 shadow-2xl">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-lg opacity-75 animate-pulse"></div>
              <Brain className="relative w-16 h-16 text-white" />
            </div>
            <Sparkles className="w-8 h-8 text-yellow-300 animate-bounce" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Hybrid RAG
            </span>
            <br />
            <span className="text-3xl md:text-4xl font-light text-blue-100">
              Intelligence System
            </span>
          </h1>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Experience the future of information retrieval with our advanced AI that combines 
            <span className="text-emerald-300 font-semibold"> vector search</span> and 
            <span className="text-purple-300 font-semibold"> knowledge graphs</span> for unprecedented accuracy
          </p>
        </div>
      </div>

      {/* Enhanced Search Interface */}
      <form onSubmit={handleSubmit} className="relative mb-8">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask any healthcare question and watch AI magic happen..."
              className="w-full pl-16 pr-40 py-6 text-lg bg-transparent rounded-2xl focus:outline-none transition-all duration-300 placeholder-gray-400"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center gap-3 font-semibold"
          >
            {isLoading ? (
              <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Searching...
              </>
            ) : (
              <>
                  <Zap className="w-5 h-5" />
                Search
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </>
            )}
          </button>
          </div>
        </div>
      </form>

      {/* Enhanced Example Queries */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {exampleQueries.map((example, index) => (
          <button
            key={index}
            onClick={() => !isLoading && onQuery(example)}
            disabled={isLoading}
            className="group text-left p-6 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl hover:border-blue-300 hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Example Query</span>
            </div>
            <div className="text-sm font-medium text-gray-800 group-hover:text-blue-700 transition-colors duration-200 leading-relaxed">
              {example}
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 mt-3 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" />
          </button>
        ))}
      </div>

      {/* Enhanced Feature Indicators */}
      <div className="flex justify-center gap-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-400 rounded-full blur-sm opacity-50"></div>
            <Database className="relative w-5 h-5 text-emerald-600" />
          </div>
          <span className="font-medium text-gray-700">Vector Search</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-400 rounded-full blur-sm opacity-50"></div>
            <Network className="relative w-5 h-5 text-purple-600" />
          </div>
          <span className="font-medium text-gray-700">Knowledge Graph</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-400 rounded-full blur-sm opacity-50"></div>
            <Zap className="relative w-5 h-5 text-amber-600" />
          </div>
          <span className="font-medium text-gray-700">Hybrid Intelligence</span>
        </div>
      </div>
    </div>
  );
}