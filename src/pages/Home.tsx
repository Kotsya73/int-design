import React, { useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { Map } from '../components/map/Map';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { FilterBar } from '../components/restaurant/FilterBar';
import { LatestReviews } from '../components/restaurant/LatestReviews';
import { useRestaurantStore } from '../store/useRestaurantStore';

export const Home: React.FC = () => {
  const { filteredRestaurants, restaurants, filters, setFilter } = useRestaurantStore();

  // Calculate map center based on filtered restaurants or default to Czech Republic center
  const mapCenter: [number, number] = useMemo(() => {
      if (filteredRestaurants.length === 1) {
          return [filteredRestaurants[0].coordinates.lat, filteredRestaurants[0].coordinates.lng];
      }
      // If city is selected, we could have a predefined map of city coordinates, 
      // but for now let's stick to a simple logic or the first restaurant.
      if (filteredRestaurants.length > 0 && filters.city) {
           return [filteredRestaurants[0].coordinates.lat, filteredRestaurants[0].coordinates.lng];
      }
      
      return [49.8175, 15.4730]; // Center of Czech Republic
  }, [filteredRestaurants, filters.city]);

  const mapZoom = filters.city ? 13 : 7;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero / Map Section */}
      <div className="relative h-[400px] w-full bg-zinc-100 lg:h-[500px]">
        <Map restaurants={filteredRestaurants} center={mapCenter} zoom={mapZoom} />
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Restaurant List */}
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-zinc-900">
            {filteredRestaurants.length} Restaurací v okolí
          </h2>

          {/* Sort Control moved here */}
          <div className="flex items-center justify-end gap-2">
             <span className="text-sm text-zinc-500 whitespace-nowrap">Seřadit podle:</span>
             <div className="relative">
                <select
                    className="h-10 appearance-none rounded-md border border-zinc-300 bg-white pl-3 pr-8 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer hover:bg-zinc-50"
                    value={filters.sortBy}
                    onChange={(e) => setFilter('sortBy', e.target.value)}
                >
                    <option value="rating">Nejlépe hodnocené</option>
                    <option value="alphabetical">Abecedně</option>
                    <option value="nearest">Nejbližší</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 text-zinc-500 pointer-events-none" />
             </div>
          </div>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center text-center">
            <p className="text-lg text-zinc-500">Nebyly nalezeny žádné restaurace odpovídající vašim kritériím.</p>
            <button 
                onClick={() => window.location.reload()} // Simple reset or use store reset
                className="mt-4 text-orange-600 hover:underline"
            >
                Zkusit vyčistit filtry
            </button>
          </div>
        )}
      </div>

      {/* Latest Reviews Section */}
      <LatestReviews restaurants={restaurants} />
    </div>
  );
};
