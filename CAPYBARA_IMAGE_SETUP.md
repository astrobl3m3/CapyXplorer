# Capybara Image Integration

## ⚠️ ACTION REQUIRED
**You need to manually save the capybara image you provided as a PNG file.**

### Steps to Complete Setup:
1. Save the capybara explorer duo image (with torch) as: `/workspaces/spark-template/src/assets/images/capybara-explorer.png`
2. Update the import in `src/lib/assets.ts`:
   ```typescript
   // Change this line:
   import capybaraExplorer from '@/assets/images/capybara-explorer.svg'
   
   // To this:
   import capybaraExplorer from '@/assets/images/capybara-explorer.png'
   ```
3. The image will automatically appear throughout the app

## Current Status
⚠️ **Pending Manual Step** - Currently using SVG placeholder. Replace with your PNG image following steps above.

## Image Location
The capybara explorer image should be saved to:
```
/workspaces/spark-template/src/assets/images/capybara-explorer.png
```

## Implementation Details
The image is imported through a centralized assets module and used throughout the application:

```typescript
// src/lib/assets.ts
import capybaraExplorer from '@/assets/images/capybara-explorer.svg'  // Change to .png
export { capybaraExplorer }
```

## Where the Image Appears
1. **Navigation Bar Logo** - Small square logo in top-left corner (Navigation.tsx)
2. **Home Page Hero** - Large featured image with torch animations (HomeView.tsx)
3. **Home Page Cards** - Small decorative images in Create, Explore, and Compete cards
4. **Empty States** - Profile, Leaderboards, and Explore views when no content is available
5. **In-Game Player Character** - The capybara is rendered as pixel art on the canvas (separate from UI image)

## Image Requirements
- **Format**: PNG (preferred), JPG, or SVG
- **Recommended Size**: 1024x1024px (square aspect ratio)
- **Style**: The image you provided shows two pixel-art capybaras (one with explorer hat holding a torch, one in green outfit) - perfect for the theme!
- **Background**: Dark/transparent background works best with the dungeon theme

## Note on Player Character
The in-game capybara player is rendered as a simple pixel-art sprite directly on the canvas using rectangles. This provides smooth performance and matches the retro game aesthetic. The hero image is used for branding and UI elements only, not the actual in-game character.
