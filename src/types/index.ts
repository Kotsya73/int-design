export interface Review {
  id: string;
  author: string;
  date: string; // ISO format
  text: string;
  rating: number;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phone: string;
  rating: number;
  cuisine: string[];
  features: string[];
  imageUrl: string;
  reviews: Review[];
  isOpen?: boolean;
}

export interface FilterState {
  search: string;
  city: string;
  cuisine: string | null;
  rating: number | null;
  features: string[];
  sortBy: 'nearest' | 'rating' | 'alphabetical';
}
