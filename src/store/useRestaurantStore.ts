import { create } from 'zustand';
import { FilterState, Restaurant } from '../types';
import { MOCK_RESTAURANTS } from '../data/restaurants';

interface RestaurantStore {
  restaurants: Restaurant[];
  filters: FilterState;
  filteredRestaurants: Restaurant[];
  setFilter: (key: keyof FilterState, value: any) => void;
  resetFilters: () => void;
  filterRestaurants: () => void;
}

const initialFilters: FilterState = {
  search: '',
  city: '',
  cuisine: null,
  rating: null,
  features: [],
  sortBy: 'rating',
};

export const useRestaurantStore = create<RestaurantStore>((set, get) => ({
  restaurants: MOCK_RESTAURANTS,
  filters: initialFilters,
  filteredRestaurants: MOCK_RESTAURANTS,

  setFilter: (key, value) => {
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    }));
    get().filterRestaurants();
  },

  resetFilters: () => {
    set({ filters: initialFilters });
    get().filterRestaurants();
  },

  filterRestaurants: () => {
    const { restaurants, filters } = get();
    
    let result = [...restaurants];

    // Filter by City
    if (filters.city) {
      result = result.filter((r) => r.city === filters.city);
    }

    // Filter by Search Term (Name or Address)
    if (filters.search) {
      const term = filters.search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(term) ||
          r.address.toLowerCase().includes(term)
      );
    }

    // Filter by Cuisine
    if (filters.cuisine) {
      result = result.filter((r) => r.cuisine.includes(filters.cuisine!));
    }

    // Filter by Rating
    if (filters.rating) {
      result = result.filter((r) => r.rating >= filters.rating!);
    }

    // Filter by Features
    if (filters.features.length > 0) {
      result = result.filter((r) =>
        filters.features.every((feature) => r.features.includes(feature))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (filters.sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      // Nearest sorting requires user location, skipping for now or implementing later
      return 0;
    });

    set({ filteredRestaurants: result });
  },
}));
