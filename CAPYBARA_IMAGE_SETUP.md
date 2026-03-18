# Capybara Image Integration

## Current Status
✅ **Completed** - The capybara explorer image has been integrated throughout the application.

## Image Location
The capybara explorer image is located at:
```
./src/assets/images/capybara-explorer.svg
```

## Implementation Details
All SVG placeholders have been replaced with the actual capybara image file. The image is imported through a centralized assets module:

```typescript
// src/lib/assets.ts
import capybaraExplorer from '@/assets/images/capybara-explorer.svg'
export { capybaraExplorer }
```

## Where the Image Appears
1. **Navigation Bar Logo** - Small square logo in top-left corner (Navigation.tsx)
2. **Home Page Hero** - Large featured image with torch animations (HomeView.tsx)
3. **Home Page Cards** - Small decorative images in Create, Explore, and Compete cards
4. **Empty States** - Profile, Leaderboards, and Explore views when no content is available
5. **In-Game Player Character** - The capybara is rendered as pixel art on the canvas (unchanged)

## Customization
To replace the image with your own:
1. Save your capybara image to: `src/assets/images/capybara-explorer.svg` (or .png/.jpg)
2. Update the import in `src/lib/assets.ts` if using a different file extension
3. The image will automatically appear throughout the app

## Image Format
- **Current Format**: SVG with pixel-art styling
- **Supported Formats**: SVG, PNG, JPG
- **Recommended Size**: 800x800px minimum (square aspect ratio)
- **Style**: Pixel art aesthetic with dungeon explorer theme

## Note on Player Character
The in-game capybara player is rendered as a simple pixel-art sprite directly on the canvas using rectangles. This provides smooth performance and matches the retro game aesthetic. The hero image is used for branding and UI elements only, not the actual in-game character.
