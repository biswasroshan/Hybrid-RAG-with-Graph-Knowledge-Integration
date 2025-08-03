import React from 'react';
import { QueryResponse, HybridResult } from '../types';
import { Database, Network, Zap, Clock, Hash, Target, ChevronRight, TrendingUp, Award, BookOpen, Search } from 'lucide-react';

interface ResultsDisplayProps {
  response: QueryResponse | null;
}

export default function ResultsDisplay({ response }: ResultsDisplayProps) {
  if (!response) return null;

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'vector':
        return <Database className="w-5 h-5 text-emerald-600" />;
      case 'graph':
        return <Network className="w-5 h-5 text-purple-600" />;
      case 'hybrid':
        return <Zap className="w-5 h-5 text-amber-600" />;
      default:
        return <Hash className="w-5 h-5" />;
    }
  };

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case 'vector':
        return 'bg-gradient-to-r from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-300 shadow-sm';
      case 'graph':
        return 'bg-gradient-to-r from-purple-50 to-purple-100 text-purple-800 border-purple-300 shadow-sm';
      case 'hybrid':
        return 'bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border-amber-300 shadow-sm';
      default:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 border-gray-300 shadow-sm';
    }
  };

  const renderResult = (result: HybridResult) => (
    <div
      key={result.id}
      className="group bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:border-blue-300 hover:-translate-y-2 hover:bg-white"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-2">
          {getSourceIcon(result.source)}
          <span className={`px-4 py-2 rounded-full text-xs font-bold border ${getSourceBadgeColor(result.source)} uppercase tracking-wide`}>
            {result.source.charAt(0).toUpperCase() + result.source.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded-full border border-blue-200">
          <Award className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-bold text-blue-700">
            {(result.confidence * 100).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-gray-800 leading-relaxed text-lg font-medium group-hover:text-gray-900 transition-colors duration-300">
          {result.content}
        </p>
      </div>

      <div className="border-t border-gray-100 pt-6">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-600 font-semibold uppercase tracking-wide">Source Information</span>
        </div>
        <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100">
          {result.summary}
        </div>
        
        {result.source === 'graph' && 'entity' in result.sourceData && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-600 font-semibold uppercase tracking-wide">Knowledge Path</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-xl border border-purple-200">
              {(result.sourceData as any).path.map((entityId: string, index: number) => {
                const entity = response.entities.find(e => e === entityId) || entityId;
                return (
                  <React.Fragment key={entityId}>
                    <span className="px-3 py-2 bg-white rounded-lg text-xs font-medium shadow-sm border border-gray-200 text-gray-700">
                      {entity}
                    </span>
                    {index < (result.sourceData as any).path.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-purple-400" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 mb-12 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {response.results.length}
            </div>
            <div className="text-sm text-gray-600 font-medium">Total Results</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
              {response.vectorResultsCount}
            </div>
            <div className="text-sm text-gray-600 font-medium">Vector Matches</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              {response.graphResultsCount}
            </div>
            <div className="text-sm text-gray-600 font-medium">Graph Entities</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">
              <Clock className="w-6 h-6 text-amber-600" />
              {response.executionTime}ms
            </div>
            <div className="text-sm text-gray-600 font-medium">Execution Time</div>
          </div>
        </div>
      </div>

      {response.entities.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border border-blue-200 rounded-2xl p-8 mb-12 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-400 rounded-full blur-sm opacity-50"></div>
              <Network className="relative w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xl font-bold text-gray-800">Detected Entities</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {response.entities.map((entity, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-bold border border-blue-200 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                {entity}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">Intelligent Search Results</h2>
        {response.results.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-600">No results found for your query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {response.results.map(renderResult)}
          </div>
        )}
      </div>
    </div>
  );
}