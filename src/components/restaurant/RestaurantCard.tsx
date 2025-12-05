import React from 'react';
import { MapPin, Phone, Star, Clock } from 'lucide-react';
import { Restaurant } from '../../types';
import { Button } from '../ui/Button';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <div className="group overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="relative h-48 overflow-hidden bg-zinc-100">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null; // Prevent infinite loop
            target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
          }}
        />
        <div className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-zinc-900 shadow-sm backdrop-blur-sm">
          {restaurant.cuisine[0]}
        </div>
        {restaurant.isOpen ? (
           <div className="absolute left-2 top-2 rounded-full bg-emerald-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm flex items-center gap-1">
             <Clock className="h-3 w-3" /> Otevřeno
           </div>
        ) : (
            <div className="absolute left-2 top-2 rounded-full bg-zinc-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm flex items-center gap-1">
             <Clock className="h-3 w-3" /> Zavřeno
           </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-lg font-bold text-zinc-900">{restaurant.name}</h3>
          <div className="flex items-center gap-1 rounded bg-orange-50 px-1.5 py-0.5 text-sm font-medium text-orange-700">
            <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
            {restaurant.rating}
          </div>
        </div>

        <div className="mb-4 space-y-2 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-zinc-400" />
            <span className="truncate">{restaurant.address}, {restaurant.city}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-zinc-400" />
            <a
              href={`tel:${restaurant.phone.replace(/\s/g, '')}`}
              className="hover:text-orange-600 hover:underline"
            >
              {restaurant.phone}
            </a>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {restaurant.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-600"
            >
              {feature}
            </span>
          ))}
        </div>

        <Button className="w-full" variant="outline">
          Zobrazit detail
        </Button>
      </div>
    </div>
  );
};
