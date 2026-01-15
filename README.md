# Dashboard UI - React + Tailwind CSS

A pixel-perfect recreation of a modern analytics dashboard using React and Tailwind CSS.

## 🚀 Features

- **Responsive Sidebar Navigation** with expandable sections and active states
- **Top Navigation Bar** with search, user avatars, and action buttons
- **Revenue Dashboard Cards** with stats, gradients, and metrics
- **Interactive Data Table** with hover effects and badges
- **Platform Analytics** with visual indicators
- **Sales Dynamic Chart** visualization
- **Clean 8px Spacing System** for consistent layout
- **Hover States & Micro-interactions** on all interactive elements

## 📦 Tech Stack

- **React** - UI library
- **Tailwind CSS v3** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **Inter Font** - Typography

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5173/`

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx      # Left navigation sidebar
│   ├── Header.jsx       # Top navbar with search and actions
│   └── Dashboard.jsx    # Main dashboard content
├── App.jsx              # Root component
├── index.css            # Tailwind directives and global styles
└── main.jsx             # Application entry point
```

## 🎨 Design System

### Colors
- **Primary Pink:** `#E91E63`
- **Primary Red:** `#F44336`
- **Gray Scale:** Tailwind's default gray palette
- **Gradients:** Pink to pink-darker for CTAs

### Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

### Spacing
- **Base Unit:** 8px
- **Custom Spacing:** 18 (4.5rem), 88 (22rem)

## 🎯 Component Breakdown

### Sidebar
- Logo and brand name
- Collapsible navigation sections
- Active state highlighting
- Bottom action icons (notifications, settings)

### Header
- Search bar with placeholder
- User avatar group
- Action buttons (menu, download, share)
- Profile menu

### Dashboard
- Revenue metrics with comparison
- Top sales and best deal cards
- Stats grid (4 cards)
- Data table with filters
- Platform analytics
- Sales dynamic chart

## 🔧 Customization

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'brand-pink': '#E91E63',
  'brand-red': '#F44336',
}
```

### Adjust Spacing
Update the spacing scale in `tailwind.config.js`:
```javascript
spacing: {
  '18': '4.5rem',
  '88': '22rem',
}
```

## 📱 Responsive Design

The dashboard is optimized for desktop screens (≥1280px) with basic mobile responsiveness:
- Sidebar collapses on mobile
- Cards stack vertically
- Table becomes horizontally scrollable

## 🎭 Hover States

All interactive elements include hover effects:
- Sidebar items: Background color change
- Buttons: Scale transform and color shift
- Table rows: Background highlight
- Cards: Subtle shadow increase

## 🚀 Production Build

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## 📝 Notes

- All components use semantic HTML for accessibility
- Icons from Lucide React library
- Clean, readable code with proper component separation
- No backend logic (UI only)

## 🎨 Design Principles

1. **Visual Excellence** - Premium gradients, modern colors, smooth animations
2. **Consistency** - 8px spacing system throughout
3. **Interactivity** - Hover states and micro-interactions
4. **Clarity** - Clear hierarchy and readable typography
5. **Performance** - Optimized components and minimal re-renders

---

**Built with ❤️ using React and Tailwind CSS**
