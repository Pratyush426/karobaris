# NagarLoop Design System

## Overview

The NagarLoop website uses a clean, modern design language inspired by **govtech dashboards**, **Stripe**, and **Linear**. This document outlines the design system, component patterns, and customization guidelines.

---

## Design Principles

1. **Clarity First** - Clear hierarchy, purposeful typography, ample whitespace
2. **Trust & Credibility** - Professional, refined, minimal animations
3. **Civic Tech Feel** - Green/teal accents for sustainability + blue for authority
4. **Inclusive** - Accessible colors, readable fonts, responsive layouts
5. **Efficient** - No unnecessary decorations; every element serves a purpose

---

## Color Palette

### Primary Colors

```
Teal (Primary Sustainability)
  50: #f0fdfa    (Lightest backgrounds)
  600: #0d9488   (Buttons, links, accents)
  700: #0f766e   (Hover states)

Blue (Trust & Authority)
  500: #3b82f6   (Secondary accents)
  600: #2563eb   (Hover states)

Green (Eco-friendly)
  500: #22c55e   (Positive actions, success)
  600: #16a34a   (Hover states)
```

### Neutral Colors

```
Slate (Text & Backgrounds)
  50: #f8fafc    (Very light backgrounds)
  100: #f1f5f9   (Light backgrounds)
  600: #475569    (Body text)
  900: #0f172a   (Headings)
```

### Semantic Colors

```
Amber: #f59e0b    (Warnings, neutral alerts)
Orange: #f97316   (Secondary actions)
Red: #ef4444      (Errors, critical alerts)
```

### Usage Examples

- **Primary CTAs**: `bg-teal-600 text-white`
- **Secondary CTAs**: `bg-white text-teal-600 border border-teal-200`
- **Hover States**: `hover:bg-teal-700`
- **Card Backgrounds**: `bg-teal-50 border-teal-200`
- **Headings**: `text-slate-900`
- **Body Text**: `text-slate-600`

---

## Typography

### Font Family

**System Font Stack** (no custom fonts needed for speed):
```
-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif
```

### Font Sizes & Weights

| Use Case | Size | Weight | CSS Class |
|----------|------|--------|-----------|
| Page Headings (H1) | 56px | 700 (Bold) | `text-5xl md:text-6xl font-bold` |
| Section Headings (H2) | 36px | 700 (Bold) | `text-4xl font-bold` |
| Card Headings (H3) | 20px | 700 (Bold) | `text-2xl font-bold` |
| Subheadings | 16px | 600 (SemiBold) | `text-lg font-semibold` |
| Body Text | 16px | 400 (Regular) | `text-base text-slate-600` |
| Small Text / Captions | 14px | 500 (Medium) | `text-sm text-slate-600` |
| Tiny Labels | 12px | 600 (SemiBold) | `text-xs font-semibold` |

### Line Height

- Headings: `leading-tight` (1.25)
- Body text: `leading-relaxed` (1.625)
- List items: `leading-relaxed`

---

## Spacing System

Uses Tailwind's 4px base unit:

```
Gap/Padding/Margin Scale:
2 = 8px    4 = 16px    6 = 24px    8 = 32px    12 = 48px
16 = 64px  20 = 80px   24 = 96px   32 = 128px
```

### Vertical Spacing Between Sections

- **Section Padding**: `py-20` (80px top & bottom)
- **Internal Section Margin**: `mb-16` (64px)
- **Element Spacing**: `gap-6` (24px for cards)

### Card/Component Padding

- **Large Cards**: `p-8` (32px all sides)
- **Medium Cards**: `p-6` (24px all sides)
- **Small Cards**: `p-4` (16px all sides)

---

## Component Patterns

### Buttons

**Primary Button (Call-to-Action)**
```jsx
<button className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
  View Solution
</button>
```

**Secondary Button**
```jsx
<button className="px-8 py-3 bg-white text-teal-600 font-semibold rounded-lg border border-teal-200 hover:bg-teal-50 transition-all duration-200">
  Partner With Us
</button>
```

**Tertiary Button**
```jsx
<button className="px-4 py-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors">
  Secondary Action
</button>
```

### Cards

**Basic Card with Hover**
```jsx
<div className="bg-white rounded-lg p-6 border border-slate-100 hover:shadow-lg transition-shadow duration-200">
  <Icon className="w-8 h-8 text-teal-600 mb-4" />
  <h3 className="font-semibold text-slate-900 mb-2">Title</h3>
  <p className="text-slate-600 text-sm">Description</p>
</div>
```

**Highlight Card (Teal Background)**
```jsx
<div className="bg-teal-50 rounded-lg p-6 border border-teal-200">
  <h3 className="font-semibold text-slate-900 mb-2">Title</h3>
  <p className="text-slate-600 text-sm">Description</p>
</div>
```

**Dark Card (For Emphasis)**
```jsx
<div className="bg-slate-900 rounded-lg p-8 text-white">
  <h3 className="text-2xl font-bold mb-6">Title</h3>
  <p className="text-slate-300">Description</p>
</div>
```

### Badges / Labels

```jsx
<span className="inline-block px-4 py-2 bg-teal-50 text-teal-700 text-sm font-semibold rounded-full border border-teal-100">
  New Feature
</span>
```

### Progress Bars

```jsx
<div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
  <div 
    className="h-full bg-gradient-to-r from-teal-500 to-blue-500 transition-all"
    style={{ width: '65%' }}
  ></div>
</div>
```

### Icons

All icons use **Lucide React**:
- Icon size: `w-8 h-8` (32px) for headings
- Icon size: `w-5 h-5` (20px) for body text
- Icon size: `w-4 h-4` (16px) for small elements
- Icon color: `text-teal-600` (primary), `text-slate-600` (secondary)

---

## Responsive Design

### Breakpoints

- **Mobile**: `< md:` (default)
- **Tablet**: `md:` (768px+)
- **Desktop**: `lg:` (1024px+)

### Layout Patterns

**2 Column (Desktop) → 1 Column (Mobile)**
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Items */}
</div>
```

**4 Column (Desktop) → 2 Column (Tablet) → 1 Column (Mobile)**
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Items */}
</div>
```

**Flex Row (Desktop) → Column (Mobile)**
```jsx
<div className="flex flex-col md:flex-row gap-4">
  {/* Items */}
</div>
```

### Text Sizing on Different Screens

```jsx
<h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
  Heading
</h1>
```

---

## Animations & Interactions

### Hover Effects

**Lift & Shadow**
```jsx
className="hover:shadow-lg transition-shadow duration-200"
```

**Scale**
```jsx
className="hover:scale-105 transition-transform duration-200"
```

**Color Change**
```jsx
className="hover:bg-teal-50 transition-colors duration-200"
```

### Transitions

- **Fast**: `duration-150` (buttons, hovers)
- **Medium**: `duration-200` (cards, section transitions)
- **Slow**: `duration-500` (progress bars, large movements)

### Avoid Over-Animation

- No auto-playing carousels
- No parallax effects
- No infinite spinning loaders
- No slide-in animations on page load
- Smooth, intentional, professional feel

---

## Shadows

| Class | Use Case |
|-------|----------|
| `shadow-sm` | Subtle depth on inputs, small cards |
| `shadow-md` | Default card shadow |
| `shadow-lg` | Hover state elevation |
| `shadow-xl` | CTAs, modals |

---

## Radius

All rounded elements use consistent corner radius:
- `rounded-lg` (8px) - Standard cards, buttons, inputs
- `rounded-xl` (12px) - Large cards, highlighted sections
- `rounded-full` (9999px) - Badges, avatars, pills

---

## Section Structure

Each section follows this pattern:

```jsx
<section className="py-20 bg-white">  {/* or bg-slate-50 for alternation */}
  <div className="max-w-7xl mx-auto px-6">
    {/* Section header */}
    <div className="text-center mb-16">
      <span className="text-teal-600 font-semibold text-sm tracking-wide">
        LABEL
      </span>
      <h2 className="text-4xl font-bold text-slate-900 mt-3">
        Section Title
      </h2>
      <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
        Description or context.
      </p>
    </div>

    {/* Section content */}
    {/* Grid, cards, or other content */}
  </div>
</section>
```

---

## Accessibility

- ✅ **Color Contrast**: Text meets WCAG AA standards (4.5:1 for body, 3:1 for large text)
- ✅ **Focus States**: All interactive elements have visible focus outlines
- ✅ **Semantic HTML**: Proper heading hierarchy (H1 → H2 → H3)
- ✅ **Alt Text**: Placeholder for all icons; use descriptive alt for images
- ✅ **Mobile Friendly**: Touch targets ≥ 44px, readable without zoom
- ✅ **Keyboard Navigation**: All buttons and links are keyboard accessible

---

## Customization Checklist

When adapting this design system for your brand:

- [ ] Replace teal/blue colors with your brand palette
- [ ] Update typography to match your fonts (web fonts if needed)
- [ ] Replace icons with your custom icon set
- [ ] Update section copy and content
- [ ] Add your logo in the header
- [ ] Connect buttons to your actual CTAs/forms
- [ ] Update social links in footer
- [ ] Test on mobile, tablet, desktop
- [ ] Check color contrast and accessibility
- [ ] Set up analytics tracking

---

## File References

- **Config**: `tailwind.config.js`
- **Main Component**: `NagarLoop.jsx`
- **Global Styles**: `index.css`
- **Setup Guide**: `README.md`

---

## Need Help?

Refer to:
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/)

---

**Design System v1.0 - NagarLoop**
