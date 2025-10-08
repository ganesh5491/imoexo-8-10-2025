# Imoexo International - React & Node.js Application

## Overview
Modern, fully-responsive React.js application for Imoexo International, an import-export business based in Pune. The application features sophisticated animations, smooth transitions, and an elegant user experience built with cutting-edge technologies.

## Project Structure
```
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components (Header, Footer, AnimatedCard)
│   │   ├── pages/         # Page components (Home, Services, About, Contact, Estore)
│   │   ├── App.jsx        # Main app with routing
│   │   └── index.css      # Global styles with Tailwind
│   ├── public/            # Static assets (images)
│   └── vite.config.js     # Vite configuration
├── server/                # Node.js Backend
│   └── index.js          # Express server
└── [legacy HTML files]   # Original static files (archived)
```

## Technology Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Advanced animation library
- **React Router** - Client-side routing

### Backend
- **Node.js 20** - JavaScript runtime
- **Express 5** - Web application framework
- **CORS** - Cross-origin resource sharing

## Animation Features Implemented

### 🪶 Hover Animations
- **Scale-up (zoom-in)** - Cards grow 1.05x on hover
- **Lift with shadow** - Cards move up with soft shadow
- **Border glow** - Gradient glow appears on hover

### 🚀 Entrance Animations (on scroll)
- **Fade-up** - Cards fade in from below
- **Slide-in** - Cards slide from left/right
- **Zoom-in** - Subtle zoom when entering viewport
- **Flip-in** - Smooth flip animation on first load

### 🌈 Continuous Background Animations
- **Gradient shift** - Animated background gradients
- **Shimmer effect** - Light sweep across elements

### ⚙️ Micro-interactions
- **Icon bounce** - Icons bounce on hover
- **Tilt (parallax)** - Cards tilt with mouse movement
- **Button effects** - Smooth hover and tap animations

## Development Setup

### Frontend (Port 5000)
```bash
cd client
npm install
npm run dev
```

### Backend (Port 3001)
```bash
cd server
npm install
npm start
```

### Both Servers
Workflows are configured to run both automatically:
- **Frontend**: Vite dev server on port 5000 (webview)
- **Backend**: Express server on port 3001 (console)

## Deployment Configuration
- **Type**: Autoscale (static site with backend)
- **Build**: `npm run build --prefix client`
- **Run**: Both frontend and backend servers

## Key Components

### AnimatedCard
Reusable component with all animation types:
- Configurable entrance animations
- Hover effects (scale, lift, glow)
- Optional tilt/parallax on mouse move
- Viewport detection for scroll animations

### Header
- Responsive navigation with mobile menu
- Animated logo hover effect
- Route highlighting
- Social media icons with bounce animations

### Pages
- **Home**: Hero section, services, products, mission/vision, contact form
- **Services**: Service cards with detailed features
- **About**: Company values and mission/vision
- **Contact**: Contact form with info cards
- **Estore**: Product catalog with cart functionality

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Hamburger menu for mobile devices
- Grid layouts adapt to screen sizes (1/2/3/4 columns)
- Touch-friendly interactions

## Recent Changes (October 8, 2025)
- **Advanced Visual Effects**: Added moving background grid, floating particles, rotating geometric shapes, and parallax effects to all pages
- **Shopping Cart**: Implemented full cart functionality with add/remove items, cart icon in navbar, and persistent storage
- **Solutions Page**: Created product catalog with modal detail views and cart integration
- **Team Information**: Updated About page with contact details (Yash Bhalekar - Founder, Rohan Bhosale - Director) and office address
- **Glitch Text Effects**: Added animated glitch text effects to all page headings
- **Scroll Management**: Implemented scroll-to-top on navigation for better UX
- **Footer Update**: Reorganized Legal section to appear after Resources
- **Content Update**: Updated homepage headline to "Your Trusted Partner in Global Trade & Supply Chain Solutions"
- **Background Effects**: Enhanced visibility with animated parallax gradients and 3D floating elements
- Converted static HTML/CSS website to React.js SPA
- Implemented Node.js/Express backend server
- Added Tailwind CSS v4 with custom theme
- Integrated Framer Motion for advanced animations
- Created reusable animated components (BackgroundEffects, GlitchText)
- Set up responsive layouts for all screen sizes
- Configured Vite with host allowance for Replit
- Configured deployment for autoscale
- **Updated branding**: Integrated new T-IMOEXO logo
- **Theme**: Clean white background with gold/orange/amber accents
- **Color scheme**: White backgrounds with amber-500, orange-600, and yellow-500 gradient accents
- **Typography pattern**: Main headings use dark text (gray-900) with accent words in gold/orange gradients
- **Contact form enhanced**: Added form state management, validation, and submission handling with success/error feedback
- **Cards & UI**: Light gray/amber gradient backgrounds with improved contrast and visibility

## Best Practices Implemented
- Component-based architecture
- Performance-optimized animations (GPU-accelerated)
- Viewport-based animation triggers (loads only when visible)
- Responsive design with mobile-first approach
- Clean separation of concerns
- Reusable animation utilities
- Professional, subtle animations (not flashy)

## User Preferences
- Clean white background design
- Gold/orange/amber accent colors
- Dark text with gold highlights on headings
- Modern, professional design aesthetic
- Smooth, subtle animations
- Responsive across all devices
- Fast loading and performance

## Color Palette
- **Primary Background**: White (#ffffff)
- **Secondary Background**: Light gray/amber gradients (gray-50, amber-50)
- **Text Colors**: Dark gray/black (gray-900, gray-700)
- **Accent Colors**: Amber-500, Orange-500/600, Yellow-500
- **Cards**: Light gradient backgrounds (from-gray-50 to-amber-50/30)
- **Borders**: Gray-200, amber-300 on hover
- **Heading Pattern**: Main text in dark (gray-900) + accent words in gold/orange gradient
