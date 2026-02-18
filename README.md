# GITNESS - Futuristic Gaming Store

A modern, cinematic gaming store built with Next.js 14, Tailwind CSS, Framer Motion, and InsForge backend.

## Features

- 🎮 **4 Pages**: Home, Store, Deals, About
- 🎨 **Futuristic Design**: Dark theme with neon gradients and glowing effects
- 🚀 **3D Background**: Spline 3D model integration on home page
- 🔐 **Authentication**: InsForge-powered signup/login/logout
- 🛒 **Shopping Cart**: Full cart functionality with checkout
- 💰 **Deals Page**: Limited-time deals with countdown timer
- 📱 **Fully Responsive**: Works on all devices

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: InsForge (PostgreSQL, Authentication, Storage)
- **3D**: Spline

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. The `.env` file is already configured with your InsForge backend credentials.

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes (products, cart, orders)
│   ├── store/        # Store page
│   ├── deals/        # Deals page
│   ├── about/        # About page
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── components/       # Reusable components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ProductCard.tsx
│   ├── CartModal.tsx
│   └── Footer.tsx
└── lib/
    └── insforge.ts   # InsForge client configuration
```

## Backend

The backend is powered by InsForge and includes:

- **Database Tables**: products, cart_items, orders
- **Authentication**: Email/password signup and login
- **APIs**: 
  - `GET /api/products` - Get all products
  - `GET /api/products/[id]` - Get single product
  - `GET /api/cart` - Get user's cart
  - `POST /api/cart` - Add item to cart
  - `DELETE /api/cart` - Remove item from cart
  - `GET /api/orders` - Get user's orders
  - `POST /api/orders` - Create order (checkout)

## Pages

### Home (`/`)
- Hero section with Spline 3D background
- "Level Up Your Game" headline
- CTA buttons to Store and Deals
- Accessible without login

### Store (`/store`)
- Product grid with all available games
- Add to cart functionality
- Requires login to access

### Deals (`/deals`)
- Limited-time deals with countdown timer
- Products with discounts
- Requires login to access

### About (`/about`)
- Mission statement
- CTA to visit store
- Accessible without login

## Design System

- **Colors**: Dark background (#0a0a0a), neon gradients (#00ffff → #0000ff, #ff7f50 → #ff69b4)
- **Fonts**: Orbitron/Rajdhani for headings, Inter for body text
- **Effects**: Glowing borders, gradient text, smooth animations

## Build for Production

```bash
npm run build
npm start
```

## License

Private project - All rights reserved
