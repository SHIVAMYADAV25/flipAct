# 🎭 Dumb Charades — Expo Router Teaching Project

A complete Expo Router app that teaches **every major routing concept** through a fun Dumb Charades (Heads Up!) game.

---

## 📁 Project Structure — The Complete File Map

```
charades-app/
├── app.json                    ← Splash screen & icon config
├── babel.config.js
├── middleware.ts               ← Route middleware (web-focused)
│
└── app/                        ← ALL routes live here
    │
    ├── _layout.tsx             ← ROOT LAYOUT (wraps everything)
    ├── index.tsx               ← / (redirect bridge)
    │
    ├── (auth)/                 ← ROUTE GROUP (invisible in URL)
    │   ├── _layout.tsx         ← Auth group layout + auth guard
    │   ├── login.tsx           → /login
    │   └── register.tsx        → /register
    │
    ├── (tabs)/                 ← ROUTE GROUP (invisible in URL)
    │   ├── _layout.tsx         ← Tab bar layout + auth guard
    │   ├── home.tsx            → /home
    │   ├── categories.tsx      → /categories
    │   ├── leaderboard.tsx     → /leaderboard
    │   └── settings.tsx        → /settings
    │
    ├── (drawer)/               ← ROUTE GROUP (invisible in URL)
    │   ├── _layout.tsx         ← Drawer layout + auth guard
    │   └── drawer-home.tsx     → /drawer-home
    │
    ├── category/
    │   └── [id].tsx            → /category/:id  ← DYNAMIC ROUTE
    │
    ├── game/
    │   ├── play.tsx            → /game/play  ← STATIC ROUTE
    │   └── result.tsx          → /game/result ← STATIC ROUTE
    │
    └── +not-found.tsx          → ANY unmatched URL ← 404 HANDLER
```

---

## 📚 Concepts Implemented

### 1. File-Based Routing Fundamentals
**File = Route. No router config needed.**

```
app/login.tsx       → /login
app/game/play.tsx   → /game/play
app/index.tsx       → /  (index is special!)
```

Every file inside `app/` automatically becomes a route. No `createStackNavigator()`, no route registration.

---

### 2. Static Routes
Fixed URLs that never change:

| File | URL |
|------|-----|
| `app/index.tsx` | `/` |
| `app/(auth)/login.tsx` | `/login` |
| `app/(tabs)/home.tsx` | `/home` |
| `app/game/play.tsx` | `/game/play` |

---

### 3. Dynamic Routes `[id]`
**One file → infinite URLs:**

```
app/category/[id].tsx
    ↓
/category/animals    → id = "animals"
/category/bollywood  → id = "bollywood"
/category/anything   → id = "anything"
```

Read the param with `useLocalSearchParams()`:
```typescript
const { id } = useLocalSearchParams<{ id: string }>();
```

**Same Name Conflict Test:**
If `app/category/animals.tsx` AND `app/category/[id].tsx` both exist:
- `/category/animals` → static file wins
- `/category/bollywood` → dynamic [id] handles it

**Multiple dynamic segments:**
```
app/game/[category]/[level].tsx
→ /game/animals/easy  → { category: "animals", level: "easy" }
```

**Catch-all routes:**
```
app/docs/[...slug].tsx
→ /docs/a/b/c  → { slug: ["a", "b", "c"] }
```

---

### 4. Route Groups `(auth)`
Folders with parentheses are **invisible in URLs**:

```
app/(auth)/login.tsx    → /login    (NOT /auth/login!)
app/(tabs)/home.tsx     → /home     (NOT /tabs/home!)
app/(drawer)/drawer-home.tsx → /drawer-home
```

Route groups exist for:
1. **Organization**: Group related screens
2. **Shared Layouts**: All files in (auth) share its _layout
3. **Protected Routes**: Apply guards to whole groups
4. **Different Navigators**: Each group can have Stack/Tabs/Drawer

---

### 5. `_layout.tsx` and Nested Layouts
**Every folder can have a layout. Layouts nest:**

```
app/_layout.tsx              ← Root (outermost wrapper)
  └── app/(tabs)/_layout.tsx ← Tabs (middle wrapper)
        └── app/(tabs)/home.tsx ← Screen (innermost)
```

When you visit `/home`, the screen renders:
1. Inside `(tabs)/_layout.tsx` (the tab bar)
2. Inside `app/_layout.tsx` (the root stack)

---

### 6. Protected Routes
**Two patterns working together:**

```typescript
// (auth)/_layout.tsx — Redirect logged-IN users OUT
if (user) return <Redirect href="/home" />;

// (tabs)/_layout.tsx — Redirect logged-OUT users to login
if (!user) return <Redirect href="/login" />;
```

This creates a complete auth flow automatically!

---

### 7. Tabs and Drawer Navigation
**Tabs:**
```typescript
import { Tabs } from "expo-router";
// In (tabs)/_layout.tsx
<Tabs>
  <Tabs.Screen name="home" options={{ title: "Home" }} />
  <Tabs.Screen name="categories" ... />
</Tabs>
```

**Drawer:**
```typescript
import { Drawer } from "expo-router/drawer";
// In (drawer)/_layout.tsx
<Drawer>
  <Drawer.Screen name="drawer-home" ... />
</Drawer>
```

---

### 8. `+not-found`
**Catches ALL unmatched routes:**

```
/unknown-path        → +not-found ✅
/deeply/nested/404   → +not-found ✅
/category/animals    → [id].tsx ✅ (route EXISTS)
/category/fake-id    → [id].tsx handles missing DATA (not 404)
```

---

### 9. Middleware and Route Protection
Three layers of protection in this app:

1. **middleware.ts** (web): Runs before route renders, can redirect
2. **_layout.tsx guards** (all platforms): `<Redirect>` in layout files
3. **Screen-level guards**: Handle missing data within a screen

---

### 10. Splash Screens and App Icons
Configured in `app.json`:

```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "backgroundColor": "#1a0533"
    }
  }
}
```

Controlled in code:
```typescript
SplashScreen.preventAutoHideAsync(); // Keep splash visible
// ... load fonts/assets ...
SplashScreen.hideAsync();            // Hide when ready
```

---

## 🎮 Game Flow

```
/login
  ↓ (sign in)
/home (tabs)
  ↓ (pick category)
/categories
  ↓ (select one)
/category/[id]  ← DYNAMIC ROUTE
  ↓ (start game)
/game/play?categoryId=animals&timer=60
  ↓ (game ends)
/game/result
  ↓ (play again or home)
/category/[id] OR /home
```

---

## 🚀 Running the App

```bash
cd charades-app
npm install
npx expo start
```

Press `i` for iOS, `a` for Android, or `w` for web.

---

## 🧪 Test Cases to Try

| Action | Expected Result |
|--------|----------------|
| Visit app without logging in | Redirects to /login |
| Visit /login when logged in | Redirects to /home |
| Visit `/category/animals` | Shows Animals category |
| Visit `/category/bollywood` | Shows Bollywood category |
| Visit `/category/fake` | Shows "Category Not Found" (not 404!) |
| Visit `/this-does-not-exist` (from settings) | Shows +not-found screen |
| Tilt phone forward during game | Marks word as CORRECT |
| Tilt phone backward during game | Skips word |
| Timer runs out | Navigates to /game/result |