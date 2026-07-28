// ============================================================
// middleware.ts  ← ROOT MIDDLEWARE
// ============================================================
//
// 📚 CONCEPT: MIDDLEWARE AND ROUTE PROTECTION
//
// In Expo Router (with Expo Router Server), middleware.ts
// runs BEFORE any route renders on the SERVER side.
// This is used for:
//   - Server-side auth checks
//   - Request logging
//   - Header modification
//   - Redirects before page loads
//
// NOTE: For CLIENT-SIDE (React Native / Expo Go) apps,
// route protection is done in _layout.tsx files using
// Redirect components — which is what we use in this project.
//
// This file exists to show WHERE server middleware goes.
// In a full-stack Expo Router app with a server:
//
//   export function middleware(request: Request) {
//     const token = request.headers.get('Authorization');
//     if (!token && !request.url.includes('/login')) {
//       return Response.redirect('/login');
//     }
//     return Response.next();
//   }
//
// For client-only apps, the guard pattern in _layout.tsx is:
//   if (!user) return <Redirect href="/login" />
// ============================================================

// Client-side apps don't use server middleware.
// Route protection is handled by layout guards in:
//   - app/(auth)/_layout.tsx (redirect if already logged in)
//   - app/(tabs)/_layout.tsx (redirect if not logged in)
export {};
