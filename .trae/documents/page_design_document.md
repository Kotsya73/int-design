# Page Design Document

## Visual Style
-   **Theme**: Clean, Modern, Appetite-inducing.
-   **Color Palette**:
    -   **Primary**: `#f97316` (Orange-500) - Action buttons, Highlights.
    -   **Secondary**: `#10b981` (Emerald-500) - "Open" status, Positive ratings.
    -   **Background**: `#f4f4f5` (Zinc-100) - Light gray background for contrast.
    -   **Surface**: `#ffffff` (White) - Cards, Header.
    -   **Text**: `#18181b` (Zinc-900) - Headings, `#52525b` (Zinc-600) - Body text.
-   **Typography**: System UI / Sans-serif (Inter).

## Components

### 1. Header
-   **Left**: Logo "Restaurace ČR" (Bold, Orange).
-   **Center**: Search Bar (Input with Search Icon), City Dropdown (Select/Combobox).
-   **Right**: Navigation Links (Home, About), Mobile Menu Burger.

### 2. Hero Section (Home Page)
-   **Background**: Subtle pattern or simple clean background.
-   **Content**: Interactive Map taking up significant vertical space (e.g., 400px height) or full-screen toggle.
-   **Alternative**: Split view (Left: Scrollable List, Right: Fixed Map). Let's go with **Vertical Layout** for simplicity on Mobile, **Side-by-Side** on Desktop if possible, or **Map on Top** for a classic directory feel.
    -   *Decision*: Map on Top (Hero) + Filter Bar + Grid of Restaurants below. This is intuitive for users who want to see "Where am I" first, then "What's available".

### 3. Filter Bar
-   Sticky below header or above the list.
-   **Elements**:
    -   Cuisine (Dropdown/Chips).
    -   Rating (Stars).
    -   Features (Checkbox Group).
    -   Sort By (Dropdown).

### 4. Restaurant Card
-   **Image**: Top 1/2 of card. Aspect ratio 16:9.
-   **Content**:
    -   Title (H3).
    -   Rating (Star icon + Number).
    -   Cuisine Tags (Small badges).
    -   Address (Map Pin Icon + Text).
    -   Phone (Phone Icon + Clickable Text).
    -   Footer: "Open Now" indicator.

### 5. Footer
-   Simple dark footer.
-   Links: About Us, Privacy Policy.
-   Copyright info.
-   SEO Text block (moved from main content).

## Mobile vs Desktop Layout
-   **Mobile**:
    -   Header: Logo + Burger Menu.
    -   Search: Visible or collapsible.
    -   Map: Collapsed by default or small strip, expandable button "View on Map".
    -   List: Single column cards.
-   **Desktop**:
    -   Header: Full navigation.
    -   Layout: Container centered (max-w-7xl).
    -   Map: Large interactive area.
    -   List: Grid (3 columns).
