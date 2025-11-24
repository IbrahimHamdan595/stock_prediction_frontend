# Spacing Standards - StockPredict Frontend

This document outlines the standardized padding and margin system used throughout the application for consistent spacing and better user experience.

## 📏 Spacing System

### Container Padding

#### Dashboard Pages (Authenticated)
```tsx
// Main container wrapper
<div className="p-6">  // 24px padding on all sides (reduced from p-8 for better mobile experience)
```

**Applied to:**
- `/dashboard` - Dashboard Overview
- `/dashboard/portfolio` - Portfolio Page
- `/dashboard/trades` - Trade History
- `/dashboard/signals` - Trading Signals
- `/dashboard/chart` - Advanced Charting
- `/dashboard/news` - News & Sentiment
- `/dashboard/risk` - Risk Management
- `/dashboard/settings` - Account Settings

#### Public Pages (Unauthenticated)
```tsx
// Main container wrapper
<div className="container mx-auto px-4 py-12">  // Horizontal 16px, Vertical 48px
```

**Applied to:**
- `/` - Landing Page (sections use py-20)
- `/markets` - Markets Overview
- `/about` - About Page
- `/strategies` - Trading Strategies
- `/faq` - FAQ Page

#### Admin Panel
```tsx
// Admin container
<div className="container mx-auto p-6">  // 24px padding
```

**Applied to:**
- `/admin` - Admin Dashboard

### Header Spacing

#### Section Headers (h1 + description)
```tsx
<div className="mb-6">  // 24px bottom margin (standardized from mb-8)
  <h1 className="text-3xl font-bold">Page Title</h1>
  <p className="text-foreground/60">Description</p>
</div>
```

**All dashboard and admin pages use consistent `mb-6` for header sections**

### Grid & Card Spacing

#### Stats Cards Grid
```tsx
// Responsive grid with adjusted gaps
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
  // Stats cards
</div>
```

**Breakdown:**
- Mobile: `gap-4` (16px gap between items)
- Desktop (md+): `gap-6` (24px gap between items)
- Bottom margin: `mb-6` (24px)

**Applied to:**
- Dashboard overview stats
- Portfolio summary cards
- Admin panel stats
- News sentiment cards

#### Feature Cards Grid (Landing Page)
```tsx
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  // Feature cards
</div>
```

#### Button Groups
```tsx
// Filter buttons with responsive layout
<div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
  <div>
    <h1>Title</h1>
    <p>Description</p>
  </div>
  <div className="flex gap-2">
    // Buttons
  </div>
</div>
```

**Applied to:**
- Signals page filter buttons
- Trades page filter buttons

### Card Internal Spacing

#### Standard Card
```tsx
<Card>
  <CardContent className="p-6">  // 24px padding inside card
    // Content
  </CardContent>
</Card>
```

#### Card with Header
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    // Content (inherits default padding)
  </CardContent>
</Card>
```

### Section Spacing (Landing Page)

#### Hero Section
```tsx
<section className="relative overflow-hidden pt-20 pb-32 px-4">
  // Hero content
</section>
```

#### Features Section
```tsx
<section className="py-20 px-4 bg-card/30">
  <div className="container mx-auto">
    // Features
  </div>
</section>
```

#### CTA Section
```tsx
<section className="py-20 px-4">
  <div className="container mx-auto">
    // CTA content
  </div>
</section>
```

## 🎯 Responsive Breakpoints

### Tailwind Breakpoints Used
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### Common Responsive Patterns

#### Mobile-First Flex Layout
```tsx
// Stack on mobile, row on desktop
<div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
```

#### Responsive Grid
```tsx
// 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
```

#### Responsive Gaps
```tsx
// Smaller gaps on mobile, larger on desktop
gap-4 md:gap-6
```

## 📐 Spacing Scale Reference

```
p-0   = 0px
p-1   = 4px
p-2   = 8px
p-3   = 12px
p-4   = 16px
p-5   = 20px
p-6   = 24px   ✅ Main dashboard container
p-8   = 32px
p-12  = 48px   ✅ CTA section content

mb-2  = 8px
mb-4  = 16px
mb-6  = 24px   ✅ Standard section margin
mb-8  = 32px
mb-12 = 48px
mb-16 = 64px

gap-2  = 8px
gap-4  = 16px  ✅ Mobile gap
gap-6  = 24px  ✅ Desktop gap
gap-8  = 32px

py-12 = 48px top/bottom  ✅ Public page sections
py-16 = 64px top/bottom
py-20 = 80px top/bottom  ✅ Landing page sections
```

## ✅ Benefits of Standardization

1. **Consistency**: All pages follow the same spacing patterns
2. **Mobile-Friendly**: Reduced padding (p-6 vs p-8) improves mobile UX
3. **Responsive**: Smaller gaps on mobile, larger on desktop
4. **Professional**: Uniform spacing creates polished appearance
5. **Maintainable**: Easy to update spacing system-wide
6. **Accessibility**: Adequate touch targets and spacing on mobile

## 🔧 Implementation Notes

### Before Standardization
- Dashboard pages used `p-8` (32px)
- Inconsistent header margins (`mb-8` vs `mb-16`)
- Fixed gaps that didn't adapt to screen size
- Public pages had varying padding (`py-8`, `py-16`, `py-20`)

### After Standardization
- Dashboard pages use `p-6` (24px) - better for mobile
- Consistent header margins (`mb-6` = 24px)
- Responsive gaps (`gap-4 md:gap-6`)
- Public pages standardized to `py-12` (48px)
- Responsive flex layouts for button groups

## 📱 Mobile Considerations

### Touch Targets
- All buttons maintain minimum 44x44px touch target
- Gap between interactive elements: minimum 8px (`gap-2`)

### Padding Reduction
- Dashboard pages reduced from `p-8` to `p-6` for more content visibility on mobile
- Maintains comfortable reading experience while maximizing screen real estate

### Responsive Stacking
- Button groups stack vertically on mobile (`flex-col md:flex-row`)
- Grid columns reduce on mobile (4 cols → 2 cols → 1 col)

## 🎨 Design Principles

1. **Breathing Room**: Adequate spacing prevents cluttered UI
2. **Visual Hierarchy**: Consistent margins establish content relationships
3. **Responsive Scaling**: Spacing adapts to screen size
4. **Grid Alignment**: All elements align to 4px grid
5. **Content First**: Spacing serves content, not vice versa

---

**Last Updated:** November 24, 2025
**Applies to:** StockPredict Frontend v1.0
**Maintained by:** Development Team
