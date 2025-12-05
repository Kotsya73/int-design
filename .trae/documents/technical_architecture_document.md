# Technical Architecture Document

## Tech Stack
-   **Frontend Framework**: React 18+ (TypeScript)
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS (with `clsx` and `tailwind-merge` for utility management)
-   **Icons**: Lucide React
-   **Map Library**: React-Leaflet (Leaflet.js) + OpenStreetMap tiles
-   **State Management**: Zustand (for filters, search state, and active map selection)
-   **Routing**: React Router DOM (v6/v7)
-   **Date Handling**: date-fns

## Project Structure
```
src/
├── assets/          # Static assets
├── components/      # Shared UI components
│   ├── ui/          # Low-level UI components (Button, Input, Card, etc.)
│   ├── layout/      # Header, Footer, Layout containers
│   ├── map/         # Map related components
│   └── restaurant/  # Restaurant specific components (Card, List)
├── hooks/           # Custom React hooks (useRestaurantFilter, etc.)
├── pages/           # Page components (Home, About, etc.)
├── store/           # Zustand stores
├── types/           # TypeScript definitions
├── utils/           # Helper functions (date formatting, mock data generators)
└── data/            # Mock data (JSON/TS objects)
```

## Data Model (Mock)
```typescript
interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  rating: number; // 0-5
  cuisine: string[]; // e.g., ['Czech', 'Italian']
  features: string[]; // e.g., ['Terrace', 'Wifi']
  imageUrl: string;
  reviews: Review[];
}

interface Review {
  id: string;
  author: string;
  date: string; // ISO format
  text: string;
  rating: number;
}
```

## State Management (Zustand)
-   `useRestaurantStore`:
    -   `restaurants`: Array of Restaurant objects.
    -   `filters`: Object { cuisine, rating, features, search }.
    -   `setFilter`: Action to update filters.
    -   `filteredRestaurants`: Computed property (selector) based on filters.

## Map Integration
-   **Leaflet**: Used for rendering the map.
-   **Markers**: Custom pins for restaurants.
-   **Interactivity**:
    -   Sync map center with selected city.
    -   Clicking a marker opens a popup or highlights the card in the list.

## Responsiveness Strategy
-   **Mobile**: Stacked layout. Map hidden by default with a "Show Map" toggle button (floating).
-   **Desktop**: Split screen or Grid + Map side-by-side (or Map above/below depending on design choice, usually side-by-side or map as a secondary view).
-   **Grid**: CSS Grid for restaurant cards (1 col mobile, 2-3 col tablet, 3-4 col desktop).
