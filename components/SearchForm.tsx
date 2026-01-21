import React, { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

interface SearchFormProps {
  onSearch: (location: string) => void;
  isLoading: boolean;
  error?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading, error }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-4 h-4 opacity-70" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full pl-10 pr-12 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-white/30 text-white placeholder-white/60"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className={`absolute right-2.5 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full ${
            isLoading || !query.trim()
              ? 'bg-gray-500/30 cursor-not-allowed'
              : 'bg-white/20 hover:bg-white/30 transition-colors'
          }`}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <MapPin className="w-4 h-4 text-white" />
          )}
        </button>
      </div>
      {error && (
        <div className="mt-2 text-red-300 text-sm text-center bg-red-900/30 p-2 rounded-lg">
          {error}
        </div>
      )}
    </form>
  );
};