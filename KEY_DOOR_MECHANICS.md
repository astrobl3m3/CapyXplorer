# Key & Door Puzzle Mechanics

## Overview
Key and door puzzle mechanics have been integrated into the Capybara Cartographer game to add strategic depth to labyrinth exploration. Players must find keys to unlock doors blocking their path to the exit.

## Features Implemented

### 1. Random Map Generation with Key/Door Pairs
- **Location**: `src/lib/labyrinth-utils.ts` - `generateRandomLabyrinth()` function
- **Behavior**: 
  - Automatically places 1-2 key/door pairs in generated labyrinths (based on path length)
  - Keys are placed before their corresponding doors along the solution path
  - Each key is uniquely identified (e.g., `key_1`, `key_2`) and matched to a specific door
  - Placement ensures players encounter keys before reaching locked doors

### 2. Visual Representation
- **Location**: `src/components/LabyrinthCanvas.tsx`
- **Display**:
  - Keys: 🔑 emoji displayed on key tiles with amber background (oklch(0.68 0.20 55))
  - Locked Doors: 🚪 emoji displayed on door tiles with bronze background (oklch(0.55 0.18 50))
  - Both elements stand out clearly on the pixel-art grid

### 3. Gameplay Mechanics
- **Location**: `src/components/views/GameplayView.tsx`
- **Key Collection**:
  - When player moves onto a key tile, the key is added to their inventory
  - Success toast notification: "Key collected!"
  - Keys persist for the duration of the run
- **Door Unlocking**:
  - Locked doors block movement until the matching key is collected
  - Attempting to pass through a locked door without the key shows error toast: "Door is locked! Find the key first."
  - With the correct key, doors open automatically (no additional action needed)

### 4. UI Display
- **Location**: `src/components/views/GameplayView.tsx`
- **Keys Collected Section**:
  - New UI panel shows all collected keys during gameplay
  - Located in the left sidebar below Time and Step-backs counters
  - Each key displays with 🔑 icon in an amber-accented container
  - Only visible when player has collected at least one key

### 5. Validation System
- **Location**: `src/lib/labyrinth-utils.ts` - `validateLabyrinthSolvability()` function
- **Smart Pathfinding**:
  - Uses state-based BFS that tracks collected keys at each position
  - Correctly evaluates if a path is solvable considering key/door dependencies
  - Prevents publishing of unsolvable labyrinths where keys are unreachable or doors block required paths

## Technical Details

### Data Structures

#### Tile Metadata for Keys
```typescript
{
  type: TileType.KEY,
  x: number,
  y: number,
  metadata: {
    keyId: string  // e.g., "key_1"
  }
}
```

#### Tile Metadata for Doors
```typescript
{
  type: TileType.LOCKED_DOOR,
  x: number,
  y: number,
  metadata: {
    doorId: string  // matches a keyId, e.g., "key_1"
  }
}
```

### Game State
```typescript
const [hasKeys, setHasKeys] = useState<Set<string>>(new Set())
```
- Tracks which keys the player has collected during the current run
- Used to determine if doors can be opened

## Design Considerations

1. **Progressive Difficulty**: Generated maps place 1-2 key/door pairs based on path length, ensuring appropriate puzzle complexity
2. **Fair Placement**: Keys always appear before their corresponding doors in the solution path
3. **Clear Feedback**: Toast notifications and visual UI clearly communicate key collection and door blocking
4. **Accessibility**: Keyboard controls (WASD/arrows) work seamlessly with key/door interactions
5. **Validation**: Comprehensive pathfinding ensures puzzles are always solvable before publication

## Future Enhancements (Potential)

- **Multi-key Doors**: Doors requiring multiple keys to unlock
- **Color-coded Keys**: Visual distinction between different key/door pairs
- **Key Expiration**: Time-limited keys for advanced puzzles
- **Master Keys**: Universal keys that open all doors
- **Sequential Unlocking**: Doors that unlock other areas revealing more keys

## Usage in Creator Studio

Creators can manually place keys and doors in the editor:
1. Select KEY tile from palette
2. Click on grid to place key
3. In metadata, assign a unique `keyId`
4. Select LOCKED_DOOR tile from palette
5. Place door on grid
6. Assign matching `doorId` in metadata
7. Validation system ensures the puzzle is solvable

Random map generation handles this automatically, creating functional puzzles that creators can further customize.
