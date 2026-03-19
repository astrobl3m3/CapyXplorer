# Enhanced Random Map Generation

## Overview
The random map generation system has been significantly enhanced to include puzzle mechanics with color-coded key/door pairs, one-way doors, and push blocks.

## New Features Implemented

### 1. Color-Coded Key/Door Pairs
- **Multiple Colors**: Keys and doors now come in 5 distinct colors:
  - Red
  - Blue
  - Green
  - Yellow
  - Purple

- **Visual Representation**:
  - Keys: Colored circles with "K" label
  - Doors: Colored squares with lock icon
  
- **Gameplay Mechanics**:
  - Each key only unlocks doors of the same color
  - Players must collect the matching key before passing through a door
  - Colored feedback messages inform players which key was collected

- **Generation Algorithm**:
  - Up to 3 key/door pairs per maze (depending on path length)
  - Keys are strategically placed before their matching doors on the solution path
  - Ensures proper spacing between key and door (minimum segment distance)

### 2. One-Way Doors
- **Directional Movement**: Doors that only allow passage in one direction (up, down, left, right)

- **Visual Representation**: Large arrow symbols (↑, ↓, ←, →) indicating allowed direction

- **Gameplay Mechanics**:
  - Players can only pass through when moving in the arrow's direction
  - Attempting to move opposite direction shows error message
  - Creates interesting puzzle dynamics and prevents backtracking

- **Generation Algorithm**:
  - Up to 2 one-way doors per maze
  - Direction is intelligently determined based on solution path flow
  - Placed at strategic points along the solution path

### 3. Push Blocks
- **Interactive Obstacles**: Movable blocks that players can push (future implementation)

- **Visual Representation**: Dark gray blocks with cross-hatch pattern

- **Generation Algorithm**:
  - Up to 1 push block per maze
  - Placed adjacent to the solution path (not on it)
  - Creates additional puzzle elements without blocking the main path

## Technical Implementation

### Type System Updates
```typescript
interface Tile {
  metadata?: {
    keyId?: string
    doorId?: string
    color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple'  // NEW
    direction?: 'up' | 'down' | 'left' | 'right'
    // ...other metadata
  }
}
```

### Validation Integration
- Key/door mechanics are fully integrated with the solvability validation system
- Pathfinding algorithm properly considers key collection when evaluating locked doors
- Ensures all generated mazes are completable with the puzzle mechanics in place

### Canvas Rendering
All new tile types have custom rendering in `LabyrinthCanvas.tsx`:
- Color-coded visual indicators for keys and doors
- Directional arrow indicators for one-way doors
- Textured block appearance for push blocks

### Gameplay Logic
Enhanced movement handler in `GameplayView.tsx`:
- Validates key ownership before allowing door passage
- Checks one-way door direction against movement direction
- Provides contextual feedback messages with color information

## Generation Statistics
For a typical maze (path length ~50-100 tiles):
- 2-3 color-coded key/door pairs
- 1-2 one-way doors
- 0-1 push blocks
- 5-8% trap coverage (spikes, ice, crumble floors)
- 3-5% power-up coverage (speed, shield, checkpoint)

## Benefits
1. **More Engaging Puzzles**: Multi-colored key/door mechanics create complex puzzle chains
2. **Strategic Planning**: Players must consider key collection order
3. **Reduced Backtracking**: One-way doors prevent trivial solutions
4. **Visual Clarity**: Color coding makes puzzle relationships immediately apparent
5. **Scalable System**: Easy to add more colors or puzzle mechanics in the future

## Future Enhancements
- Push block movement mechanics (currently visual only)
- Multi-key doors (requiring multiple keys)
- Colored path regions (themed areas)
- Key transformation mechanics (combine keys)
- Conditional teleporters (requiring specific keys)
