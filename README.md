# Paradise Nursery Shopping Application

A responsive, full-featured online houseplant shopping cart application built with React, Redux Toolkit, React Router, and Vite.

## Project Description

**Paradise Nursery** (*Where Green Meets Serenity*) is an online storefront for curated indoor plants. Users can explore the nursery's story on the landing page, browse 18 unique houseplants across three distinct categories—Air Purifying Plants, Aromatic Plants, and Low Maintenance Plants—and manage their selections in a real-time Redux-powered shopping cart.

## Features

- **Landing Page & About Us**: Full-screen greenhouse hero with dark overlay, brand story, mission & vision, sustainability commitment, and benefits of indoor plants.
- **Categorized Product Catalog**: 18 unique houseplants organized into Air Purifying, Aromatic, and Low Maintenance categories with category filtering, pricing, descriptions, and local plant photography.
- **Real-Time Redux Cart State**:
  - `Add to Cart` buttons dispatch Redux actions, immediately update the navbar cart count, and disable duplicate additions from the catalog.
  - Items automatically re-enable in the catalog when deleted or reduced to zero from the cart.
  - Consistent navigation bar across catalog and cart pages displaying total item quantity.
- **Full Cart Management**:
  - Live summary of total plants and total cart amount (`Sum of Unit Price × Quantity`).
  - Per-item quantity increment (`+`), decrement (`-`), item subtotal calculation, and complete deletion.
  - Empty cart view (`$0.00`), `Continue Shopping` navigation, and `Checkout` coming-soon confirmation.
- **Responsive Design**: Clean green-and-white nursery aesthetic tailored for desktop, tablet, and mobile screens.

## Technologies Used

- **React 19** (JSX)
- **Vite** (Build tool & dev server)
- **Redux Toolkit** & **React Redux** (State management)
- **React Router DOM** (`HashRouter` for client-side and GitHub Pages routing)
- **CSS3** (Custom responsive layouts, flexbox, CSS grid)
- **Git & GitHub Pages** (Version control and static hosting)

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/anamikchangole/e-plantShopping.git
   cd e-plantShopping
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application Locally

Start the development server:

```bash
npm run dev
```

Then open the local URL printed in the terminal (typically `http://localhost:5173/e-plantShopping/`).

To create and preview a production build locally:

```bash
npm run build
npm run preview
```

## Live Deployment

- **GitHub Pages URL**: https://anamikchangole.github.io/e-plantShopping/
