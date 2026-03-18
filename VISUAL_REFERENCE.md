# 🎨 Visual Reference: Where Your Capybara Image Appears

This document shows exactly where your beautiful pixel-art capybara explorer duo will appear throughout the app.

## 🖼️ Your Image
Two adorable pixel-art capybaras:
- **Left**: Explorer with brown hat, holding a flickering torch 🔥
- **Right**: Explorer in green outfit with adventuring gear 🎒
- **Background**: Dark dungeon setting with stone textures
- **Colors**: Warm browns, ambers, oranges from torchlight

## 📍 Usage Map

### 1. Navigation Bar (Every Page)
```
┌─────────────────────────────────────────────────┐
│ [🖼️ Logo] Capybara Cartographer  [Menu Items] │  ← 48×48px square
└─────────────────────────────────────────────────┘
```
**Effect**: Border glow that pulses on hover

### 2. Home Page Hero (Large Feature)
```
┌──────────────────────────────────────┐
│                                      │
│        ╔══════════════════╗          │
│        ║                  ║          │
│   🔥   ║   🖼️ Your       ║   🔥     │  ← 320×320px
│        ║   Capybaras     ║          │     with torch glow
│        ║                  ║          │     & flame icons
│        ╚══════════════════╝          │
│                                      │
│    CAPYBARA CARTOGRAPHER             │
│                                      │
└──────────────────────────────────────┘
```
**Effects**: 
- Torch-glow shadow (flickering animation)
- Bouncing flame icons on corners
- Rounded corners with amber border

### 3. Feature Cards (Home Page)
```
┌─────────────────────────┐  ┌─────────────────────────┐
│ CREATE            [🖼️] │  │ EXPLORE           [🖼️] │  ← 64×64px
│                         │  │                         │     subtle bg
│ Design pixel-art...     │  │ Discover mazes...       │     (opacity 20%)
│                         │  │                         │
│ [Start Creating]        │  │ [Browse Labyrinths]     │
└─────────────────────────┘  └─────────────────────────┘
```
**Effect**: Fades to 30% opacity on card hover

### 4. Empty States

#### Explore View (No Labyrinths)
```
┌──────────────────────────────────────┐
│                                      │
│          ╔════════════╗              │
│          ║  🖼️       ║              │  ← 160×160px
│          ║  Capybaras ║              │     centered
│          ╚════════════╝              │
│                                      │
│      No Labyrinths Yet               │
│   Be the first to create one!        │
│                                      │
└──────────────────────────────────────┘
```

#### Profile View
```
┌──────────────────────────────────────┐
│                                      │
│       ╔═══════════╗  🔥              │
│       ║  🖼️      ║                  │  ← 128×128px
│       ║ Capybaras ║                  │     with flame badge
│       ╚═══════════╝                  │
│                                      │
│         Coming Soon                  │
│  View your stats & achievements      │
│                                      │
└──────────────────────────────────────┘
```

#### Leaderboards View
```
┌──────────────────────────────────────┐
│                                      │
│   ╔════╗    🏆    ╔════╗            │
│   ║🖼️ ║           ║🖼️ ║            │  ← Two 96×96px
│   ╚════╝           ╚════╝            │     champion images
│                                      │
│          🔥 Coming Soon              │
│   Top performers will appear here    │
│                                      │
└──────────────────────────────────────┘
```

## 🎨 Visual Effects Applied

### Torch Glow (Flickering Animation)
```css
box-shadow: 
  0 0 40px rgba(212, 164, 74, 0.4),    /* Inner glow */
  0 0 80px rgba(212, 164, 74, 0.2);    /* Outer glow */

animation: torch-flicker 2s infinite;   /* Subtle pulse */
```

### Border Styling
```css
border: 4px solid rgba(212, 164, 74, 0.5);  /* Amber border */
border-radius: 16px;                         /* Rounded corners */
```

### Image Rendering (Pixel-Perfect)
```css
image-rendering: pixelated;         /* Crisp pixel edges */
image-rendering: crisp-edges;       /* No blur/smooth */
```

### Background Integration
```css
background: 
  radial-gradient(torchlight),      /* Warm center glow */
  linear-gradient(stone tones),     /* Dark dungeon */
  repeating-grid(subtle);           /* Stone texture */
```

## 🌈 Color Palette (Extracted from Image)

Your capybara image has these dominant colors:

| Color | Hex | OKLCH | Element |
|-------|-----|-------|---------|
| **Torch Flame** | `#FFB84D` | `oklch(0.80 0.18 65)` | Flame icons, highlights |
| **Warm Amber** | `#D4A44A` | `oklch(0.68 0.20 55)` | Glow, accents, CTAs |
| **Brown Fur** | `#A0826D` | `oklch(0.55 0.08 50)` | Primary buttons |
| **Explorer Gear** | `#8B6F47` | `oklch(0.48 0.10 48)` | Secondary elements |
| **Dark Shadow** | `#2C1810` | `oklch(0.12 0.02 50)` | Text on light |
| **Stone Wall** | `#5C4033` | `oklch(0.30 0.04 45)` | Card backgrounds |
| **Deep Black** | `#1A1410` | `oklch(0.15 0.02 50)` | Page background |

All UI colors are derived from your image! 🎨

## 📐 Responsive Sizing

| Viewport | Nav Logo | Hero | Cards | Empty States |
|----------|----------|------|-------|--------------|
| **Mobile** (< 768px) | 40×40px | 256×256px | 48×48px | 128×128px |
| **Tablet** (768-1024px) | 48×48px | 320×320px | 56×56px | 144×144px |
| **Desktop** (> 1024px) | 48×48px | 320×320px | 64×64px | 160×160px |

## ✨ Interactive States

### Hover Effects
```
Normal:   opacity: 1.0,  scale: 1.0,  glow: medium
Hover:    opacity: 1.0,  scale: 1.05, glow: strong
Active:   opacity: 0.95, scale: 0.98, glow: medium
```

### Animation Timings
- **Hover transitions**: 200ms ease-in-out
- **Glow flicker**: 2s infinite ease-in-out
- **Bounce (flames)**: 1s infinite ease-in-out
- **Scale on hover**: 300ms ease-out

## 🎯 Perfect Use Cases

Your image works perfectly because:
- ✅ **Square aspect ratio** (1:1) - Works in all contexts
- ✅ **Dark background** - Blends with dungeon theme
- ✅ **Clear subjects** - Recognizable at any size
- ✅ **Warm colors** - Matches torch aesthetic
- ✅ **Pixel-art style** - Consistent with game design
- ✅ **Duo composition** - Great for paired displays (leaderboards)

## 🚀 After You Add the Image

The transformation is **instant**:
1. Save PNG to `src/assets/images/capybara-explorer.png`
2. Update import in `src/lib/assets.ts`
3. Refresh the page ✨

You'll see:
- 🔥 Flickering torch effects
- 🎨 Your capybaras in navigation
- 🌟 Hero display with animations
- 🏆 Champions on leaderboards
- 🎭 Friendly empty states

All styled with pixel-perfect rendering and warm ambient glow!

---

**Your image is the heart of this app's visual identity.** Every effect and color was designed to showcase those adorable explorer capybaras! 🎮✨
