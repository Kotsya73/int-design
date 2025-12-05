import React from 'react';
import { format } from 'date-fns';
import { cs } from 'date-fns/locale';
import { Star } from 'lucide-react';
import { Restaurant } from '../../types';

interface LatestReviewsProps {
  restaurants: Restaurant[];
}

export const LatestReviews: React.FC<LatestReviewsProps> = ({ restaurants }) => {
  // Flatten all reviews from all restaurants and sort by date (newest first)
  const allReviews = restaurants
    .flatMap((restaurant) =>
      restaurant.reviews.map((review) => ({
        ...review,
        restaurantName: restaurant.name,
        restaurantCity: restaurant.city,
      }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3); // Show only top 3 latest reviews

  if (allReviews.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="mb-8 text-2xl font-bold text-zinc-900">Nejnovější recenze restaurací</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {allReviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col rounded-lg border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                    {review.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{review.author}</p>
                    <p className="text-xs text-zinc-500">
                      {format(new Date(review.date), 'd. M. yyyy', { locale: cs })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm font-medium text-zinc-900">{review.rating}</span>
                </div>
              </div>

              <p className="mb-4 flex-1 text-sm italic text-zinc-600">"{review.text}"</p>

              <div className="mt-auto border-t border-zinc-200 pt-4">
                <p className="text-xs font-medium text-zinc-500">Restaurace:</p>
                <p className="text-sm font-semibold text-orange-600">
                  {review.restaurantName} ({review.restaurantCity})
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
