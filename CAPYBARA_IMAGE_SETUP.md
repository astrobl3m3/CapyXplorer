# Capybara Image Integration Guide

## Image Location
The capybara explorer image should be saved to:
```
/workspaces/spark-template/src/assets/images/capybara-explorers.png
```

## Current Implementation
The app currently uses SVG-based placeholders throughout the UI. Once you add the actual image file, the components will automatically display it.

## Where the Image Appears
1. **Navigation Bar Logo** - Small square logo in top-left corner
2. **Home Page Hero** - Large featured image with torch animations
3. **Empty States** - Profile, Leaderboards, and Explore views
4. **In-Game Player Character** - The capybara is rendered as pixel art on the canvas

## Image Requirements
- **Format**: PNG with transparent background (or JPG)
- **Recommended Size**: 800x800px minimum (square aspect ratio)
- **Style**: Pixel art aesthetic matching the provided reference

## To Add the Image:
1. Create the directory: `mkdir -p src/assets/images`
2. Save the capybara image as: `src/assets/images/capybara-explorers.png`
3. The components are already configured to use this image path

## Note on Player Character
The in-game capybara player is rendered as a simple pixel-art sprite directly on the canvas using rectangles. This provides smooth performance and matches the retro game aesthetic. The main hero image from the reference is used for branding and UI elements, not the actual in-game character.
