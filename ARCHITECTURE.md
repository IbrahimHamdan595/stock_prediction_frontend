# 🏗️ Architecture & Component Hierarchy

## 📐 Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Next.js App Router                      │
│                    (Server Components)                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                      Root Layout                             │
│                  (AuthProvider wrapper)                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
              ┌───────────────┴───────────────┐
              │                               │
┌─────────────▼──────────────┐  ┌────────────▼─────────────┐
│      Public Routes         │  │   Protected Routes       │
│  - Landing Page            │  │   - Dashboard            │
│  - Markets                 │  │   - Admin Panel          │
│  - Strategies              │  │                          │
│  - About/FAQ               │  │   (Wrapped in            │
│  - Auth Pages              │  │   ProtectedRoute)        │
└────────────────────────────┘  └──────────────────────────┘
```

## 🔐 Authentication Flow

```
User Access Page
       ↓
Is Authenticated? ←─────── AuthContext.tsx
       │                   (useAuth hook)
       │                         ↓
       ├─ YES → Allow Access     │
       │         (Continue)       │
       │                         │
       └─ NO → Redirect          │
           to /auth/login        │
                                 │
Login Form Submit ───────────────┘
       ↓
API: POST /auth/login
       ↓
Store JWT Token + User Data
       ↓
Redirect to /dashboard
```

## 📊 Component Hierarchy

### Public Layout
```
app/page.tsx (Landing)
├── Navbar
│   ├── Logo
│   ├── Navigation Links
│   └── Auth Buttons
├── Hero Section
├── Features Grid
├── Stats Display
├── CTA Section
└── Footer
    ├── Brand Info
    ├── Link Columns
    └── Social Links
```

### Dashboard Layout
```
app/dashboard/page.tsx
└── ProtectedRoute
    └── DashboardSidebar
        ├── Sidebar
        │   ├── Logo
        │   ├── Navigation Menu
        │   │   ├── Overview
        │   │   ├── Portfolio
        │   │   ├── Trades
        │   │   ├── Signals
        │   │   ├── Chart
        │   │   ├── News
        │   │   ├── Risk
        │   │   └── Settings
        │   └── User Info + Logout
        │
        └── Main Content Area
            ├── Page Header
            ├── Stats Cards
            ├── Data Tables
            └── Action Buttons
```

## 🔄 Data Flow

### API Request Flow
```
Component
    ↓
useEffect/Event Handler
    ↓
API Function (lib/api.ts)
    ↓
API Client (lib/api-client.ts)
    ↓
Axios Interceptor (adds auth token)
    ↓
HTTP Request to Backend
    ↓
Response
    ↓
Update Component State
    ↓
Re-render UI
```

### State Management
```
┌──────────────────────────────────────┐
│           Global State               │
│                                      │
│  AuthContext (contexts/AuthContext)  │
│  - user                              │
│  - isAuthenticated                   │
│  - login()                           │
│  - logout()                          │
│  - refreshUser()                     │
└──────────────────────────────────────┘
              ↓
    Consumed by all components via:
         useAuth() hook
              ↓
    ┌─────────┴─────────┐
    │                   │
Local State      Local State
(useState)       (useState)
in Components    in Components
```

## 📦 File Structure Detail

```
frontend/
│
├── app/                           # Next.js App Router
│   ├── layout.tsx                # Root layout (wraps AuthProvider)
│   ├── page.tsx                  # Landing page
│   ├── globals.css               # Global styles (Binance theme)
│   │
│   ├── auth/                     # Authentication pages
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── 2fa/page.tsx
│   │
│   ├── dashboard/                # Protected dashboard
│   │   ├── page.tsx             # Overview
│   │   ├── portfolio/page.tsx
│   │   ├── trades/page.tsx
│   │   ├── signals/page.tsx
│   │   ├── chart/page.tsx
│   │   ├── news/page.tsx
│   │   ├── risk/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── admin/                    # Admin panel
│   │   └── page.tsx
│   │
│   └── (public)/                 # Public pages
│       ├── markets/page.tsx
│       ├── strategies/page.tsx
│       ├── about/page.tsx
│       └── faq/page.tsx
│
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx           # Variants: default, outline, etc.
│   │   ├── Card.tsx             # Card, CardHeader, CardContent
│   │   ├── Input.tsx            # With label and error support
│   │   ├── Modal.tsx            # Reusable dialog
│   │   └── Table.tsx            # Responsive data table
│   │
│   ├── layout/                   # Layout components
│   │   ├── Navbar.tsx           # Global navigation
│   │   ├── Footer.tsx           # Global footer
│   │   └── DashboardSidebar.tsx # Dashboard navigation
│   │
│   └── ProtectedRoute.tsx        # Auth guard wrapper
│
├── contexts/
│   └── AuthContext.tsx           # Authentication state
│
├── lib/
│   ├── api-client.ts            # Axios instance + interceptors
│   ├── api.ts                   # All API endpoint functions
│   └── utils.ts                 # Utility functions (cn, format, etc.)
│
├── types/
│   └── index.ts                 # All TypeScript type definitions
│
├── .env.local                    # Environment variables
├── .env.example                  # Environment template
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind config
├── next.config.ts                # Next.js config
│
├── README.md                     # Main documentation
├── PROJECT_SUMMARY.md            # Feature overview
├── QUICK_START.md                # Quick start guide
└── ARCHITECTURE.md               # This file
```

## 🎯 Component Dependencies

### UI Component Relationships
```
Button
  └── Used in: All forms, cards, modals

Card
  └── Used in: Dashboard, landing, all data displays

Input
  └── Used in: Auth forms, settings, admin panel

Modal
  └── Used in: Admin panel (API keys, data refresh)

Table
  └── Used in: Markets, trades, admin users

Navbar
  └── Used in: All public pages

Footer
  └── Used in: All public pages

DashboardSidebar
  └── Used in: All dashboard pages
```

### Context Usage
```
AuthContext
  └── useAuth() hook
       ├── Used in: Navbar (auth buttons)
       ├── Used in: All dashboard pages (user info)
       ├── Used in: ProtectedRoute (access control)
       └── Used in: Login/Register (auth actions)
```

## 🔌 API Integration Pattern

### Centralized API Structure
```
lib/api.ts
  ├── authApi
  │   ├── login()
  │   ├── register()
  │   ├── logout()
  │   └── getCurrentUser()
  │
  ├── marketApi
  │   ├── getMarkets()
  │   ├── getMarketData()
  │   └── getOHLCV()
  │
  ├── signalsApi
  │   ├── getSignals()
  │   └── generateSignal()
  │
  ├── tradesApi
  │   ├── getTrades()
  │   ├── createTrade()
  │   └── closeTrade()
  │
  ├── portfolioApi
  │   ├── getPortfolio()
  │   └── getPerformance()
  │
  ├── newsApi
  │   ├── getNews()
  │   └── getSentimentAnalysis()
  │
  ├── userApi
  │   ├── updateProfile()
  │   ├── getRiskSettings()
  │   └── updateRiskSettings()
  │
  └── adminApi
      ├── getUsers()
      ├── getAPIKeys()
      └── refreshHistoricalData()
```

## 🎨 Styling Architecture

### Tailwind Utility Classes
```
Global Theme (globals.css)
  └── CSS Variables
       ├── --background
       ├── --foreground
       ├── --primary
       ├── --secondary
       ├── --success
       ├── --destructive
       └── --border

Component-Level
  └── Tailwind Classes
       ├── Responsive: md:, lg:, xl:
       ├── States: hover:, focus:, active:
       ├── Dark Mode: dark: (ready)
       └── Custom: bg-primary, text-success, etc.

Utility Functions (lib/utils.ts)
  ├── cn() - Class name merging
  ├── formatCurrency()
  ├── formatPercent()
  └── getChangeColor()
```

## 🔄 Routing Structure

```
Next.js App Router (File-based)

/ (root)
├── /                           → Landing page
├── /auth
│   ├── /auth/login            → Login page
│   ├── /auth/register         → Register page
│   ├── /auth/forgot-password  → Password reset
│   └── /auth/2fa              → 2FA verification
│
├── /dashboard [Protected]
│   ├── /dashboard             → Overview
│   ├── /dashboard/portfolio   → Portfolio view
│   ├── /dashboard/trades      → Trade history
│   ├── /dashboard/signals     → Trading signals
│   ├── /dashboard/chart       → TradingView chart
│   ├── /dashboard/news        → News feed
│   ├── /dashboard/risk        → Risk management
│   └── /dashboard/settings    → User settings
│
├── /admin [Protected + Admin Only]
│   └── /admin                 → Admin panel
│
└── (Public Pages)
    ├── /markets               → Market data
    ├── /strategies            → Strategy showcase
    ├── /about                 → About page
    └── /faq                   → FAQ page
```

## 🔒 Security Layers

```
1. Client-Side Route Guard
   ↓
   ProtectedRoute component
   ↓
   Check authentication state
   ↓
   Redirect if not authenticated

2. API Request Interceptor
   ↓
   Add Authorization header
   ↓
   Send JWT token with request

3. API Response Interceptor
   ↓
   Check for 401 Unauthorized
   ↓
   Clear auth + redirect to login

4. Token Storage
   ↓
   localStorage (access_token)
   ↓
   Cleared on logout/401
```

## 📱 Responsive Breakpoints

```
Tailwind Breakpoints:
- Default: 0px - 639px      (Mobile)
- sm:      640px - 767px    (Mobile landscape)
- md:      768px - 1023px   (Tablet)
- lg:      1024px - 1279px  (Desktop)
- xl:      1280px+          (Large desktop)

Component Behavior:
- Navbar: Hamburger menu < md, Full menu >= md
- Sidebar: Hidden < md, Visible >= md
- Grids: 1 col < md, 2 cols md, 3-4 cols lg+
- Tables: Horizontal scroll < md
```

## 🚀 Performance Considerations

1. **Code Splitting**: Automatic by Next.js per route
2. **Image Optimization**: Next.js Image component ready
3. **CSS**: Tailwind purges unused styles
4. **API Calls**: Centralized in lib/api.ts
5. **State**: Minimal global state (auth only)

---

This architecture provides a scalable, maintainable foundation for the StockPredict platform. The component-based approach with centralized API and state management makes it easy to extend and modify features as needed.
