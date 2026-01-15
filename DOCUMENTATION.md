# Dashboard UI - Component Documentation

## 📋 Table of Contents
1. [Component Overview](#component-overview)
2. [Sidebar Component](#sidebar-component)
3. [Header Component](#header-component)
4. [Dashboard Component](#dashboard-component)
5. [Styling Guidelines](#styling-guidelines)
6. [Customization Guide](#customization-guide)

---

## Component Overview

The dashboard is built with three main components that work together to create a cohesive UI:

```
App.jsx
├── Sidebar.jsx (Fixed left navigation)
├── Header.jsx (Top bar with search and actions)
└── Dashboard.jsx (Main content area)
```

---

## Sidebar Component

**Location:** `src/components/Sidebar.jsx`

### Features
- Fixed positioning on the left side
- Expandable/collapsible sections
- Active state highlighting
- Badge notifications
- Bottom action icons

### Key Elements
```jsx
- Logo section (Codename.com)
- Navigation items (Starred, Recent)
- Sales list section (expandable)
- Reports section (expandable)
- Bottom icons (Notifications, Settings)
```

### State Management
```jsx
const [expandedItems, setExpandedItems] = React.useState({
  goals: false,
  sales: true,
  reports: true,
  myReports: true,
});
```

### Styling
- Width: `w-64` (16rem / 256px)
- Background: White
- Border: Right border with gray-200
- Active state: Pink gradient background

### Customization
To add a new navigation item:
```jsx
<NavItem icon={YourIcon} label="Your Label" />
```

To add a new section:
```jsx
<SectionHeader label="Your Section" hasAdd />
```

---

## Header Component

**Location:** `src/components/Header.jsx`

### Features
- Search functionality
- User avatar group
- Action buttons
- Profile menu

### Key Elements
```jsx
- Search input with icon
- User avatars (AA, EY, MA)
- Action buttons (Menu, Download, Share)
- Profile avatar with gradient
```

### Layout
- Margin left: `ml-64` (to account for sidebar)
- Padding: `px-6 py-4`
- Border: Bottom border with gray-200

### User Avatars
Each avatar has:
- Size: `w-8 h-8`
- Border: 2px white border
- Negative margin: `-ml-2` for overlap
- Hover effect: Scale transform

### Customization
To add a new user:
```jsx
{
  name: 'User Name',
  avatar: '👤',
  initials: 'UN'
}
```

---

## Dashboard Component

**Location:** `src/components/Dashboard.jsx`

### Features
- Revenue metrics cards
- Stats grid
- Data table with filters
- Platform analytics
- Sales dynamic chart

### Layout Structure
```jsx
Dashboard
├── Title Bar (New report + Timeframe)
├── Revenue Section
│   ├── Main Revenue Card
│   ├── Top Sales Card
│   └── Best Deal Card
├── Stats Cards Grid (4 cards)
├── Data Table
├── Platform Stats & Chart Grid
│   ├── Work with platforms
│   └── Sales dynamic
└── Revenue Platform Card
```

### Revenue Card
```jsx
<div className="bg-white rounded-xl p-6 border border-gray-200">
  - Main value: $528,976
  - Growth badges: +7.81%, $27,235.00
  - Comparison text
  - User breakdown (Armin, Mikasa, Eren, Other)
</div>
```

### Stats Cards
Each card includes:
- Label (Deals, Revenue, Value, Win rate)
- Value or percentage
- Optional badge
- Optional trend indicator

### Data Table
Features:
- Filterable columns
- Hover row highlighting
- Badge indicators
- Avatar display
- Action buttons

Columns:
1. Sales (name + avatar)
2. Revenue (deals count + amount)
3. Leads (count)
4. KPI (decimal value)
5. W/L (percentage + badges)

### Customization

#### Add a new stat card:
```jsx
<StatsCard 
  label="Your Metric" 
  value="$XX,XXX" 
  badge="XXk" 
/>
```

#### Add a table row:
```jsx
<TableRow
  name="User Name"
  avatar="UN"
  revenue="$XXX,XXX"
  deals={XX}
  kpi="X.XX"
  wl="XX%"
  badges={['AI', XX]}
  avatarColor="bg-blue-500"
/>
```

---

## Styling Guidelines

### Color Palette
```css
/* Primary Colors */
Pink: #E91E63 (brand-pink)
Red: #F44336 (brand-red)

/* Background */
Main BG: #E8E4DF (warm beige)
Card BG: #FFFFFF (white)

/* Text */
Primary: #111827 (gray-900)
Secondary: #6B7280 (gray-600)
Tertiary: #9CA3AF (gray-400)

/* Borders */
Border: #E5E7EB (gray-200)
```

### Spacing System
Based on 8px increments:
```
4px  = 0.5
8px  = 1
12px = 1.5
16px = 2
24px = 3
32px = 4
48px = 6
```

### Typography
```css
Font Family: 'Inter', system-ui, sans-serif
Weights: 300, 400, 500, 600, 700

Sizes:
- xs: 0.75rem (12px)
- sm: 0.875rem (14px)
- base: 1rem (16px)
- lg: 1.125rem (18px)
- xl: 1.25rem (20px)
- 2xl: 1.5rem (24px)
- 3xl: 1.875rem (30px)
- 4xl: 2.25rem (36px)
```

### Border Radius
```css
- sm: 0.125rem (2px)
- DEFAULT: 0.25rem (4px)
- md: 0.375rem (6px)
- lg: 0.5rem (8px)
- xl: 0.75rem (12px)
- 2xl: 1rem (16px)
```

### Shadows
```css
- sm: 0 1px 2px rgba(0,0,0,0.05)
- DEFAULT: 0 1px 3px rgba(0,0,0,0.1)
- md: 0 4px 6px rgba(0,0,0,0.1)
- lg: 0 10px 15px rgba(0,0,0,0.1)
```

---

## Customization Guide

### Changing the Theme Color

1. **Update Tailwind Config:**
```javascript
// tailwind.config.js
colors: {
  'brand-pink': '#YOUR_COLOR',
}
```

2. **Update Component Classes:**
Search for `pink-` classes and replace with your color:
```jsx
// Before
className="bg-pink-500"

// After
className="bg-brand-pink"
```

### Adding a New Dashboard Card

1. **Create the card structure:**
```jsx
<div className="bg-white rounded-xl p-6 border border-gray-200">
  <h3 className="text-sm font-medium text-gray-700 mb-4">
    Your Card Title
  </h3>
  {/* Your content */}
</div>
```

2. **Add to Dashboard grid:**
```jsx
<div className="grid grid-cols-3 gap-4">
  {/* Existing cards */}
  {/* Your new card */}
</div>
```

### Modifying the Sidebar

1. **Add a new section:**
```jsx
<div className="mb-6">
  <SectionHeader label="Your Section" hasAdd />
  <NavItem icon={YourIcon} label="Item 1" />
  <NavItem icon={YourIcon} label="Item 2" />
</div>
```

2. **Add expandable items:**
```jsx
const [expandedItems, setExpandedItems] = React.useState({
  yourSection: false, // Add this
});

<div
  onClick={() => toggleExpand('yourSection')}
>
  {/* Expandable content */}
</div>
```

### Responsive Breakpoints

```javascript
// Mobile First Approach
sm: '640px'   // Small devices
md: '768px'   // Tablets
lg: '1024px'  // Laptops
xl: '1280px'  // Desktops
2xl: '1536px' // Large screens
```

Example usage:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Responsive grid */}
</div>
```

---

## Performance Tips

1. **Memoize expensive components:**
```jsx
const MemoizedComponent = React.memo(YourComponent);
```

2. **Use keys for lists:**
```jsx
{items.map((item, index) => (
  <div key={item.id}>{/* content */}</div>
))}
```

3. **Lazy load icons:**
```jsx
import { Icon } from 'lucide-react';
```

4. **Optimize images:**
- Use WebP format
- Implement lazy loading
- Set explicit width/height

---

## Accessibility

1. **Semantic HTML:**
```jsx
<nav> for navigation
<header> for headers
<main> for main content
<button> for clickable elements
```

2. **ARIA labels:**
```jsx
<button aria-label="Close menu">
  <Icon />
</button>
```

3. **Keyboard navigation:**
- All interactive elements are focusable
- Tab order is logical
- Enter/Space activate buttons

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Troubleshooting

### Styles not applying
1. Check Tailwind config
2. Verify PostCSS setup
3. Clear build cache: `rm -rf node_modules/.vite`
4. Restart dev server

### Icons not showing
1. Verify lucide-react installation
2. Check import statements
3. Ensure icon name is correct

### Layout issues
1. Check parent container widths
2. Verify flex/grid properties
3. Inspect with browser DevTools

---

**Last Updated:** January 2026
**Version:** 1.0.0
