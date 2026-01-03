# Frontend - React + Vite

This is a **React 18** application built with **Vite** for fast development and optimized builds.

## 🚀 Migration Completed

Successfully migrated from **Create React App + CRACO** to **Vite + React**.

### Key Changes:
- ✅ Removed CRA and CRACO dependencies
- ✅ Added Vite for blazing fast development
- ✅ TypeScript support maintained
- ✅ Path aliases (@/*) working via tsconfig
- ✅ All UI components and logic intact
- ✅ Environment variables updated (VITE_ prefix)
- ✅ Created centralized API utility (`src/lib/api.ts`)

## 📦 Tech Stack

- **React 18.2** - UI library
- **Vite 5.4** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible component primitives
- **Axios** - HTTP client for API calls
- **React Router DOM** - Client-side routing
- **React Hook Form + Zod** - Form handling and validation

## 🛠️ Available Scripts

### Development
```bash
yarn dev
# or
npm run dev
```
Starts the development server at `http://localhost:3000`

### Build
```bash
yarn build
# or
npm run build
```
Builds the app for production to the `build` folder.

### Preview Production Build
```bash
yarn preview
# or
npm run preview
```
Preview the production build locally.

## 🔌 API Integration

### Current Setup
The app currently uses **mock data** from `src/data/mockData.ts`.

### Backend Integration
To connect to your backend:

1. **Update environment variable** in `.env`:
   ```env
   VITE_BACKEND_URL=http://your-backend-url:port
   ```

2. **Enable API calls** in `src/lib/api.ts`:
   - Uncomment the API functions you need
   - Update endpoint URLs to match your backend routes
   - Example:
   ```typescript
   // Uncomment to use:
   export const fetchVendors = async () => {
     return makeRequest({
       method: 'GET',
       url: '/vendors',
     });
   };
   ```

3. **Replace mock data** in components:
   ```typescript
   // Before (using mock data):
   import { vendors } from '@/data/mockData';
   
   // After (using API):
   import { fetchVendors } from '@/lib/api';
   
   useEffect(() => {
     const loadVendors = async () => {
       const data = await fetchVendors();
       setVendors(data);
     };
     loadVendors();
   }, []);
   ```

### API Configuration
The `api.ts` file includes:
- ✅ Axios instance with base URL configuration
- ✅ Request/Response interceptors for auth tokens
- ✅ Error handling
- ✅ Example CRUD operations (commented out)
- ✅ TypeScript support

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # Reusable UI components (Radix UI)
│   │   └── ...         # Feature components
│   ├── data/           # Mock data (currently active)
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utilities and configurations
│   │   ├── api.ts      # ⭐ API client (ready to connect)
│   │   └── utils.js    # Helper functions
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   ├── App.js          # Main app wrapper
│   ├── VendorApp.tsx   # Main application logic
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── .env                # Environment variables
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── package.json        # Dependencies and scripts
```

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **CSS Variables** for theming (in `index.css`)
- **Responsive Design** with Tailwind breakpoints

## 🔧 Path Aliases

Import from `src/` using the `@/` alias:

```typescript
// ✅ Use this:
import { Button } from '@/components/ui/button';
import { fetchVendors } from '@/lib/api';

// ❌ Instead of:
import { Button } from '../../../components/ui/button';
```

## 🌐 Environment Variables

Create/update `.env` file in the root:

```env
VITE_BACKEND_URL=http://localhost:8001
```

Access in code:
```typescript
const backendUrl = import.meta.env.VITE_BACKEND_URL;
```

**Important:** All environment variables must be prefixed with `VITE_` to be exposed to the client.

## 📝 Notes

- Hot Module Replacement (HMR) is enabled for instant updates during development
- TypeScript strict mode is disabled for gradual migration (can be enabled in `tsconfig.json`)
- All existing components and functionality remain unchanged
- Mock data is preserved in `src/data/mockData.ts`

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Start development server:**
   ```bash
   yarn dev
   ```

3. **Build for production:**
   ```bash
   yarn build
   ```

## 🆘 Troubleshooting

### Port already in use
If port 3000 is busy, update `vite.config.ts`:
```typescript
server: {
  port: 3001, // Change to any available port
}
```

### Path alias not working
Make sure both `tsconfig.json` and `vite.config.ts` have matching path configurations.

### Environment variables not loading
- Ensure variables are prefixed with `VITE_`
- Restart the dev server after changing `.env`

---

**Migration Date:** January 2026  
**Build Tool:** Vite 5.4  
**React Version:** 18.2
