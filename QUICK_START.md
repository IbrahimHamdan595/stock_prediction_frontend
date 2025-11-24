# 🚀 Quick Start Guide - StockPredict Frontend

## Prerequisites
- Node.js 18+ installed
- Backend API running on `http://localhost:8000` (or configure your API URL)

## Installation (5 minutes)

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages (~2-3 minutes).

### Step 3: Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

### Step 4: Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 First Steps

### 1. View Landing Page
- Navigate to `http://localhost:3000`
- Explore features, stats, and design

### 2. Try Authentication
- Click "Sign Up" or go to `/auth/register`
- Register with any email/password (connects to your backend)
- Or login at `/auth/login`

### 3. Explore Dashboard
After logging in, you'll be redirected to `/dashboard`:
- **Overview**: Portfolio summary and stats
- **Portfolio**: Detailed positions
- **Trades**: Trade history
- **Signals**: AI trading signals
- **Chart**: TradingView integration
- **News**: Market news with sentiment
- **Risk**: Risk management settings
- **Settings**: Account preferences

### 4. Test Public Pages
- `/markets` - Market data
- `/strategies` - Trading strategies
- `/about` - Company info
- `/faq` - FAQ section

### 5. Admin Panel (if admin user)
- Navigate to `/admin`
- Manage users and API keys

## 🎨 Customization

### Change Theme Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #fcd535;        /* Yellow - Change this */
  --success: #0ecb81;        /* Green */
  --destructive: #f6465d;    /* Red */
}
```

### Change Backend URL
Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://your-api.com/api/v1
```

### Add New Page
```bash
# Create new route
mkdir app/your-page
# Create page component
touch app/your-page/page.tsx
```

## 🔍 Project Structure

```
frontend/
├── app/                    # Pages (Next.js App Router)
│   ├── auth/              # Auth pages
│   ├── dashboard/         # User dashboard
│   ├── admin/             # Admin panel
│   └── (public pages)/    # Landing, Markets, etc.
├── components/            # React components
│   ├── ui/               # UI components
│   └── layout/           # Layout components
├── contexts/             # React contexts
├── lib/                  # Utilities
├── types/                # TypeScript types
└── .env.local            # Environment variables
```

## 🧪 Testing Different Features

### Test Portfolio
1. Login to dashboard
2. Go to `/dashboard/portfolio`
3. View positions (data from backend API)

### Test Signals
1. Go to `/dashboard/signals`
2. Filter by BUY/SELL
3. View confidence scores and indicators

### Test Trading
1. Go to `/dashboard/trades`
2. View open/closed trades
3. Filter by status

### Test News Sentiment
1. Go to `/dashboard/news`
2. View bullish/bearish news
3. Check sentiment scores

## 🔧 Common Issues & Solutions

### Issue: "Module not found"
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "API connection failed"
- Check backend is running
- Verify `.env.local` has correct API URL
- Check browser console for errors

### Issue: "Page not loading"
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: "TypeScript errors"
```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P -> "TypeScript: Restart TS Server"
```

## 📦 Build for Production

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Check Build
```bash
npm run build
# Check .next folder for output
```

## 🚀 Deployment

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod
```

### Environment Variables on Host
Set these on your hosting platform:
```
NEXT_PUBLIC_API_URL=https://your-production-api.com/api/v1
NEXT_PUBLIC_WS_URL=wss://your-production-api.com/ws
```

## 📚 Key Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm start              # Start production server

# Code Quality
npm run lint           # Run ESLint

# Type Checking
npx tsc --noEmit       # Check TypeScript errors
```

## 🎓 Learning Resources

### Next.js 15
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Utility Classes](https://tailwindcss.com/docs/utility-first)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🐛 Debugging Tips

### Enable Verbose Logging
```typescript
// In lib/api-client.ts
console.log('API Request:', url, data)
console.log('API Response:', response)
```

### Check Network Requests
1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by "Fetch/XHR"
4. Check API calls and responses

### TypeScript Errors
- Check `types/index.ts` for type definitions
- Ensure all imports are correct
- Restart TypeScript server if needed

## 💡 Pro Tips

1. **Use React DevTools** - Install React DevTools browser extension
2. **Hot Reload** - Changes auto-reload, no restart needed
3. **Component Inspector** - Right-click → Inspect to see component structure
4. **API Mocking** - Comment out API calls to work with mock data
5. **Responsive Design** - Use browser DevTools device toolbar (Ctrl+Shift+M)

## 🎉 You're Ready!

Your StockPredict frontend is now running and ready for development. The application includes:

✅ Complete authentication system
✅ User dashboard with all features
✅ Admin panel
✅ Public pages
✅ Responsive design
✅ Professional UI

Start by exploring the dashboard and connecting it to your backend API!

---

**Need Help?** Check `PROJECT_SUMMARY.md` for complete feature list and `README.md` for detailed documentation.
