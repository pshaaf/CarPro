# CarPro - Vehicle Marketplace App

## Overview
CarPro is a React Native mobile application built with Expo that serves as a vehicle marketplace. The app allows users to browse vehicles, save favorites, and explore financing options.

## Project Architecture

### Frontend (React Native with Expo)
- **Navigation**: React Navigation 7 with bottom tabs
- **State Management**: React Query for server state, React useState for local state
- **Styling**: StyleSheet with design tokens from constants/theme.ts

### Backend (Express.js)
- **Server**: Express running on port 5000
- **API**: RESTful endpoints for vehicle data

### Key Directories
```
client/
  ├── components/     # Reusable UI components
  ├── constants/      # Theme, colors, typography
  ├── hooks/          # Custom React hooks
  ├── lib/            # Utilities (query client, API helpers)
  ├── navigation/     # Navigation configuration
  ├── screens/        # Screen components
  └── App.tsx         # Root component

server/
  ├── index.ts        # Server entry point
  ├── routes.ts       # API routes
  └── storage.ts      # Data storage interface
```

## Design System

### Colors
- Blue Gradient: #4A90E2 → #5BA3F5
- Turquoise Accent: #17A2B8
- Price Green: #2C7A3B
- Badge Red: #D32F2F

### Typography
- Greeting: 24px Bold
- Section Headers: 16px Bold
- Vehicle Primary: 14px Semibold
- Vehicle Secondary: 12px Regular
- Price: 16px Bold

## Current State
The app currently implements:
- Explore screen with vehicle listings
- Bottom tab navigation (5 tabs)
- Vehicle cards with favorites toggle
- Search bar UI
- Chat button FAB

## Recent Changes
- December 16, 2025: Initial prototype created with pixel-perfect fidelity to provided design
- Generated app icon and vehicle images
- Implemented MainTabNavigator with 5 tabs
- Created VehicleCard component with favorites and purchase badge support

## User Preferences
- Priority on pixel-perfect design fidelity
- Goal is to convert this React Native code to Swift later
- Clean component structure that maps to SwiftUI
