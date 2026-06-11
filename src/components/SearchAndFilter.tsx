import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface SearchAndFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function SearchAndFilter({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}: SearchAndFilterProps) {
  const categories = [
    { id: 'all', label: 'Todo el Territorio' },
    { id: 'toponimia', label: 'Toponimia (Tierra)' },
    { id: 'antroponimia', label: 'Antroponimia (Apellidos)' },
    { id: 'mitos', label: 'Mitos de Origen (Espíritu)' },
    { id: 'vocablos', label: 'Léxico y Vocablos (Semilla)' },
  ];

  return (
    <div className="w-full bg-surface-container-low border border-stone-gray/20 rounded-2xl p-4 mb-6 shadow-sm">
      {/* Search Input */}
      <div className="relative flex items-center mb-4">
        <Search className="absolute left-3 w-5 h-5 text-stone-gray/70" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Busca toponimias, apellidos, mitos o raíces ancestrales..."
          className="w-full pl-10 pr-10 py-2.5 bg-surface rounded-xl border border-stone-gray/30 text-on-surface placeholder:text-stone-gray/60 focus:outline-none focus:ring-1 focus:ring-deep-moss focus:border-deep-moss text-sm font-sans"
          id="search-input-field"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 p-1 rounded-full text-stone-gray/70 hover:bg-surface-container-high transition-all"
            id="clear-search-btn"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Advanced Filters section */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-on-surface-variant font-semibold">
          <SlidersHorizontal className="w-3.5 h-3.5 text-terracotta-ochre" />
          <span>Filtros Avanzados del Saber</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                id={`filter-chip-${cat.id}`}
                className={`px-3 py-1.5 rounded-full text-xs font-sans transition-all duration-350 active:scale-95 ${
                  isActive
                    ? 'bg-deep-moss text-white shadow-sm font-medium'
                    : 'bg-surface hover:bg-surface-container-high text-on-surface-variant border border-stone-gray/20'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
