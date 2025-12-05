import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useRestaurantStore } from '../../store/useRestaurantStore';
import { CITIES, CUISINES } from '../../data/restaurants';

export const FilterBar: React.FC = () => {
  const { filters, setFilter } = useRestaurantStore();

  return (
    <div className="sticky top-16 z-40 border-b border-zinc-200 bg-white/95 py-4 shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          {/* City Select */}
          <div className="relative">
            <select
              className="h-10 appearance-none rounded-md border border-zinc-300 bg-white pl-3 pr-8 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer hover:bg-zinc-50"
              value={filters.city}
              onChange={(e) => setFilter('city', e.target.value)}
            >
              <option value="">Všechna města</option>
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 text-zinc-500 pointer-events-none" />
          </div>

          {/* Cuisine Select */}
          <div className="relative">
            <select
              className="h-10 appearance-none rounded-md border border-zinc-300 bg-white pl-3 pr-8 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer hover:bg-zinc-50"
              value={filters.cuisine || ''}
              onChange={(e) => setFilter('cuisine', e.target.value || null)}
            >
              <option value="">Všechny kuchyně</option>
              {CUISINES.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 text-zinc-500 pointer-events-none" />
          </div>

          {/* Rating Select */}
          <div className="relative">
            <select
              className="h-10 appearance-none rounded-md border border-zinc-300 bg-white pl-3 pr-8 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer hover:bg-zinc-50"
              value={filters.rating || ''}
              onChange={(e) => setFilter('rating', e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Hodnocení</option>
              <option value="4">4+ hvězdiček</option>
              <option value="3">3+ hvězdičky</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
