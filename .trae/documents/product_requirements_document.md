# Product Requirements Document (PRD)

## Project Overview
Redesign and rebuild of the "Restaurace ČR" website to address UI/UX issues, improve interactivity, and modernize the technology stack. The goal is to create a user-friendly platform for discovering restaurants in the Czech Republic.

## Key Objectives
1.  **Modern UI/UX**: Replace outdated design with a responsive, clean interface.
2.  **Interactive Map**: Replace static image maps with a fully interactive map (zoom, pan, click).
3.  **Improved Navigation**: Fix the "wall of text" issue for cities using dropdowns or search-based navigation.
4.  **Better Search & Filtering**: Implement faceted search and sorting options.
5.  **Mobile Adaptability**: Ensure full responsiveness across all devices.

## Functional Requirements

### 1. Interactive Map
-   Use OpenStreetMap (via Leaflet) or similar.
-   Display pins for restaurants.
-   Allow clustering (optional but good for performance).
-   Clicking a region or pin zooms in or shows details.

### 2. Navigation
-   **City Selection**: Dropdown menu with search functionality or an alphabetical index, replacing the massive button grid.
-   **Header**: Clear navigation links (Home, About, etc.).

### 3. Restaurant Listings
-   **Cards**: Modern card design with:
    -   Restaurant Name (prominent).
    -   Photo preview.
    -   Cuisine type / Tags.
    -   Rating.
    -   Address & Clickable Phone Number.
    -   "Open/Closed" status (optional).
-   **Layout**: Grid view or List view, responsive.

### 4. Search & Filters
-   **Keyword Search**: Name, address, or city.
-   **Filters**:
    -   Cuisine (Italian, Czech, Asian, etc.).
    -   Rating (Stars).
    -   Features (Terrace, Wi-Fi, Parking).
-   **Sorting**:
    -   Nearest (requires Geolocation).
    -   Rating (High to Low).
    -   Alphabetical.

### 5. Restaurant Details (Optional/Future)
-   Dedicated page for each restaurant with full description, menu, and reviews.

### 6. Content & SEO
-   Move generic SEO text to Footer or "About Us" page.
-   Ensure correct date formatting (Czech locale: d. M. yyyy).

## User Stories
-   As a user, I want to find restaurants near me on an interactive map.
-   As a user, I want to filter restaurants by "Czech Cuisine" and "Has Terrace".
-   As a user on a mobile phone, I want to easily scroll through the list without navigating a huge list of cities.
-   As a user, I want to call a restaurant directly by tapping the phone number.

## Technical Constraints
-   Frontend-focused (React + Vite).
-   Mock data for initial implementation.
-   Responsive design using Tailwind CSS.
