# Design Guidelines: Vehicle Marketplace iOS App

## Authentication & User Flow

**Auth Required**: YES
- User is greeted with personalized "WELCOME BACK, [NAME]" - indicates user accounts
- Features requiring auth: Favorites, Purchase tracking, Saved searches, Account settings
- **Auth Implementation**:
  - Apple Sign-In (primary, iOS requirement)
  - Google Sign-In (secondary option)
  - Mock authenticated state in prototype with default user "Paul"
  - Include Account tab for logout and profile management

## Navigation Architecture

**Root Navigation**: Tab Bar (5 tabs)
- **Tab 1 - Explore** (Home icon): Main browsing interface (default active tab)
- **Tab 2 - Sell/Trade** (Tag icon): Vehicle selling/trade-in flow
- **Tab 3 - Finance** (Dollar sign icon): Financing options and calculators
- **Tab 4 - Favorites** (Heart icon): Saved/favorited vehicles
- **Tab 5 - Account** (Person icon): User profile, settings, logout

**Tab Bar Styling**:
- Position: Bottom of screen with safe area inset
- Active tab: White icon with label
- Inactive tabs: White at 60% opacity
- Background: Solid white with subtle top border (1px, rgba(0,0,0,0.1))

## Screen Specifications

### Explore Screen (Home)
**Purpose**: Browse vehicles, search inventory, view recently viewed items

**Layout**:
- **Header (Custom)**:
  - Height: 200px including status bar
  - Background: Linear gradient (vertical) from #4A90E2 (top) to #5BA3F5 (bottom)
  - Content (safe area top inset):
    - "WELCOME BACK, PAUL" text - white, bold, 18px, left-aligned with 20px horizontal padding
    - Search bar (40px horizontal margins, 16px top margin from greeting):
      - White background, 12px border radius, height 50px
      - Placeholder: "Search Make, Model, or Keyword" in gray (#999999)
      - Right button: "GO" - turquoise background (#17A2B8), white text, 60px width, rounded right corners
      - Magnifying glass icon on left (gray)
  - Header is NOT transparent - uses custom gradient design

- **Main Content**:
  - Root: ScrollView with white background
  - Top padding: 20px from header
  - Bottom inset: tabBarHeight + 20px

- **Sections**:
  1. "Recently Viewed" heading (16px, bold, #333333, 20px horizontal padding)
  2. Vehicle card list (vertical stack, 16px spacing between cards)

**Vehicle Card Component**:
- Container: White background, 12px border radius, subtle shadow (offset: 0,2 / opacity: 0.08 / radius: 4)
- Padding: 16px
- Layout (horizontal):
  - **Left**: Square vehicle image (100x100px, 8px border radius, gray placeholder background)
  - **Center** (flex: 1, 12px left margin):
    - Year/Make/Model (14px, semibold, #333333) - Example: "2022 GMC"
    - Trim/Details (12px, regular, #666666, 4px top margin) - Example: "Sierra 1500 AT4 Crew Cab"
    - Price (16px, bold, #2C7A3B, 8px top margin) - Format: "$60,990"
  - **Right**: Chevron icon (16px, #CCCCCC, center-aligned)
- **Badge** (if applicable):
  - Position: Absolute top-right of card (8px from edges)
  - Background: #D32F2F (red)
  - Text: "PURCHASE IN PROGRESS" (10px, white, bold, uppercase)
  - Padding: 6px horizontal, 4px vertical
  - Border radius: 4px
- **Favorite Icon**:
  - Position: Absolute bottom-right of image (8px from edges)
  - Heart outline icon, white color, 20px size
  - Filled heart when favorited

## Visual Design System

### Color Palette
**Primary Colors**:
- Blue Gradient Start: #4A90E2
- Blue Gradient End: #5BA3F5
- Turquoise Accent: #17A2B8 (search GO button)
- Green Price: #2C7A3B
- Red Badge: #D32F2F

**Neutral Colors**:
- Dark Text: #333333
- Medium Text: #666666
- Light Text: #999999
- Border Gray: #CCCCCC
- Background White: #FFFFFF
- Card Shadow: rgba(0,0,0,0.08)

### Typography
**System Font**: San Francisco (iOS default)
- Greeting: 18px Bold, White
- Section Headers: 16px Bold, #333333
- Vehicle Primary: 14px Semibold, #333333
- Vehicle Secondary: 12px Regular, #666666
- Price: 16px Bold, #2C7A3B
- Search Placeholder: 14px Regular, #999999
- Badge Text: 10px Bold, White, Uppercase
- Tab Labels: 11px Regular

### Component Guidelines

**Search Bar**:
- Interactive states: Tap opens keyboard, "GO" button triggers search
- Active state: Blue outline (2px, #4A90E2) when focused

**Vehicle Cards**:
- Touchable: Entire card navigates to vehicle detail screen
- Press feedback: Scale down to 0.98, opacity 0.9
- Favorite icon: Independent touchable area, toggles filled/outline state

**Tab Bar Icons**:
- Use Feather icons from @expo/vector-icons
- Size: 24px
- Active/inactive opacity transition: 200ms ease

### Accessibility
- All interactive elements minimum 44x44px touch target
- Text contrast ratios meet WCAG AA standards
- VoiceOver labels for all icons and images
- Vehicle images: Alt text with year, make, model

### Required Assets
**Icons**:
- Tab bar icons (5): home, tag, dollar-sign, heart, user (Feather icon set)
- Search icon: magnifying glass (Feather)
- Navigation: chevron-right (Feather)
- Favorite: heart outline/filled (Feather)

**Vehicle Images**:
- Generate 3 placeholder vehicle images (sedan, truck, SUV perspectives)
- Dimensions: 300x300px minimum
- Format: Realistic automotive product photography style
- Backgrounds: Neutral gray or white

**User Profile**:
- Default avatar for "Paul" - professional placeholder
- Generate 2-3 alternative avatar options in Account settings

### Interaction Design
- Screen transitions: Standard iOS push/pop with 300ms duration
- Card taps: Immediate visual feedback, navigate after 100ms delay
- Search: Debounce input by 300ms before filtering
- Tab switches: Instant with cross-fade animation
- Pull-to-refresh: Available on Explore screen to reload recently viewed vehicles