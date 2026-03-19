# Capybara Cartographer - Product Requirements Document

A pixel-art labyrinth creation and exploration platform where users build intricate mazes and compete for the fastest solve times.

**Experience Qualities:**
1. **Playful** - Charming pixel-art aesthetic with a cute capybara protagonist creates an inviting, whimsical atmosphere
2. **Strategic** - Deep mechanics around labyrinth design and optimization reward thoughtful play and creative problem-solving
3. **Competitive** - Leaderboards and performance metrics drive replayability and community engagement

**Complexity Level**: Complex Application (advanced functionality, likely with multiple views)
This is a full-featured game platform with multiple modes (creator/player), complex state management (grid editing, pathfinding validation, gameplay physics), persistent leaderboards, social features, and real-time performance tracking.

## Essential Features

### Authentication & User Management
- **Functionality**: GitHub-based authentication with guest mode
- **Purpose**: Enable user-generated content, leaderboards, and social features while allowing casual play
- **Trigger**: Landing page "Sign In" button or any authenticated action
- **Progression**: Click Sign In → Authenticate via GitHub → Return to app with user context → Access creator tools
- **Success criteria**: Users can create accounts, guests can browse/play, authenticated users appear on leaderboards

### Creator Studio (Map Editor)
- **Functionality**: Visual grid-based editor for designing 32×32 tile labyrinths
- **Purpose**: Empower users to create challenging, creative mazes with diverse mechanics
- **Trigger**: Authenticated user clicks "Create New Labyrinth"
- **Progression**: Open editor → Select tiles from palette → Paint on grid → Add special tiles (start/exit/traps/monsters) → Test play → Validate solvability → Publish with metadata
- **Success criteria**: Users can design, test, validate, and publish playable labyrinths with multiple tile types

### Explorer Gameplay
- **Functionality**: Real-time labyrinth navigation with performance tracking
- **Purpose**: Provide engaging, skill-based gameplay with measurable outcomes
- **Trigger**: User clicks "Play" on a labyrinth
- **Progression**: Load labyrinth → Render capybara at start → Move via WASD/arrows → Track time/step-backs → Reach exit → Display results → Submit to leaderboard
- **Success criteria**: Smooth movement, accurate tracking of metrics, clear win/loss states

### Labyrinth Validation System
- **Functionality**: Pathfinding algorithm ensures mazes are solvable before publishing, accounting for key/door mechanics
- **Purpose**: Guarantee quality user experience - no unsolvable labyrinths
- **Trigger**: Creator clicks "Validate" or "Publish"
- **Progression**: Run BFS/A* from start to exit → Check reachability with state tracking for collected keys → Account for locked doors blocking paths → Display result → Block publish if unsolvable
- **Success criteria**: Only solvable labyrinths can be published; validation correctly handles key/door puzzles; clear feedback on validation failure

### Discovery & Browse System
- **Functionality**: Searchable, filterable gallery of published labyrinths
- **Purpose**: Help players find engaging content matching their preferences
- **Trigger**: User navigates to "Explore" page
- **Progression**: Display grid of labyrinths → Filter by newest/trending/difficulty/tags → Click labyrinth → View details/stats/leaderboard → Click "Run Now"
- **Success criteria**: Fast browsing, accurate filters, clear preview of difficulty and popularity

### Leaderboard System
- **Functionality**: Per-labyrinth rankings by time (primary) and step-backs (tiebreaker)
- **Purpose**: Drive competition and replayability
- **Trigger**: User completes a labyrinth
- **Progression**: Finish run → Calculate metrics → Compare to existing records → Insert into leaderboard → Display rank → Show top 10
- **Success criteria**: Accurate rankings, real-time updates, visible personal bests

### Performance Tracking
- **Functionality**: Track timer, step-back counter, and visit history per run
- **Purpose**: Provide measurable skill progression and optimization targets
- **Trigger**: Run begins when player makes first move
- **Progression**: Start timer → Track each tile visit → Increment step-backs on revisits → Stop timer at exit → Display stats
- **Success criteria**: Accurate millisecond timing, correct step-back counting, persistent across runs

### Random Map Generation
- **Functionality**: AI-powered labyrinth generation with puzzle elements including key/door mechanics
- **Purpose**: Provide creators with functional starting templates to customize
- **Trigger**: Creator clicks "Generate Random Map" in Creator Studio
- **Progression**: Click generate → LLM creates maze using recursive backtracking → Places start/exit in distant corners → Adds 1-2 key/door pairs along solution path → Adds traps (spikes, ice, crumble floors) → Adds power-ups (speed boost, shield, checkpoint) → Validates solvability → Loads into editor
- **Success criteria**: Generated maps are always solvable, include puzzle elements (keys/doors), have appropriate difficulty balance, and are immediately playable

### Key & Door Puzzle Mechanics
- **Functionality**: Locked doors block paths until corresponding keys are collected
- **Purpose**: Add strategic puzzle elements requiring exploration and path planning
- **Trigger**: Player encounters locked door or key tile during gameplay
- **Progression**: Player navigates to key → Steps on key tile → Key added to inventory → Player can now pass through matching locked door → Door opens automatically when approached with correct key
- **Success criteria**: Keys persist in inventory, doors only open with matching keys, visual feedback shows collected keys, validation accounts for key/door dependencies in pathfinding
- **Functionality**: User profile with created labyrinths, best runs, and stats
- **Purpose**: Showcase achievements and foster creator/player identity
- **Trigger**: Click username or "My Profile"
- **Progression**: Load profile → Display created labyrinths → Show leaderboard appearances → List badges/achievements
- **Success criteria**: Clear visualization of user contributions and accomplishments

## Edge Case Handling

- **Unsolvable Labyrinth**: Validation blocks publish with clear error message and suggestion to check path
- **Empty Labyrinth**: Require at least start, exit, and connecting path before allowing publish
- **Guest Attempting to Create**: Prompt to sign in with GitHub, explain benefits
- **Network Failure Mid-Run**: Preserve run state locally, prompt to retry submission when connection restored
- **Duplicate Labyrinth Names**: Append unique ID or prompt creator to choose different title
- **Invalid Movement**: Block capybara from moving into walls or out of bounds
- **Key Without Door**: Allow but flag as unnecessary in validation report
- **Monster Blocking Only Path**: Validation catches and reports as unsolvable
- **Extremely Long Run Times**: Auto-cap at 1 hour, mark as abandoned

## Design Direction

The design should evoke atmospheric dungeon exploration with a warm torchlight aesthetic inspired by the pixel-art capybara adventurers. Think dark stone corridors illuminated by flickering amber torches, creating a cozy yet mysterious underground atmosphere. The UI should feel like ancient stone tablets lit by firelight, with warm orange/amber accents providing guidance through the darkness. The pixel-art labyrinths should be the visual focus while providing clear, accessible tools and feedback with a rich, immersive color palette.

## Color Selection

**Primary Color**: Earthy Bronze (oklch(0.55 0.18 50)) - Represents ancient stone passages and adventure gear. Used for structural elements and secondary actions, evoking the weathered browns of exploration equipment.

**Secondary Colors**: 
- Deep Dungeon Shadow (oklch(0.20 0.03 45)) - Rich dark background for cards and panels, creating depth and atmosphere
- Midnight Stone (oklch(0.15 0.02 50)) - Main page background, establishing the underground dungeon setting

**Accent Color**: Torchlight Amber (oklch(0.68 0.20 55)) - Warm, glowing orange that mimics flickering torchlight. Used for primary CTAs, headings, and interactive elements. Creates focal points that guide users through the dark interface.

**Foreground/Background Pairings**:
- Light Cream on Dark Background (oklch(0.95 0.01 70) on oklch(0.15 0.02 50)) - Ratio 12.8:1 ✓
- Accent Amber on Card Background (oklch(0.68 0.20 55) on oklch(0.20 0.03 45)) - Ratio 5.2:1 ✓
- Accent on Midnight (oklch(0.68 0.20 55) on oklch(0.15 0.02 50)) - Ratio 6.8:1 ✓
- White on Bronze (oklch(0.98 0 0) on oklch(0.55 0.18 50)) - Ratio 4.9:1 ✓

## Font Selection

Typography should balance readability with retro gaming charm while maintaining a modern edge.

- **Headings & Labels**: "Press Start 2P" - Authentic pixel font for titles and game UI elements, reinforcing the pixel-art aesthetic
- **Body Text & UI**: "Space Grotesk" - Clean, geometric sans-serif with technical precision that complements pixel art without competing

**Typographic Hierarchy**:
- H1 (Page Titles): Press Start 2P Bold/32px/tight tracking - For major sections like "Creator Studio"
- H2 (Section Headers): Press Start 2P Bold/20px/tight tracking - For card titles and dialogs
- H3 (Subsections): Space Grotesk SemiBold/18px/normal tracking
- Body (UI Text): Space Grotesk Regular/14px/relaxed leading (1.6) - For descriptions, stats, instructions
- Small (Metadata): Space Grotesk Regular/12px/relaxed leading - For timestamps, tags, secondary info
- Button Text: Space Grotesk Medium/14px/slight tracking - For clear, clickable actions

## Animations

Animations should feel snappy and game-like, enhancing feedback without slowing down interactions. Use quick, purposeful motion that reinforces the retro game aesthetic: pixel-perfect tile movements for the capybara (no smooth interpolation, jump between tiles), subtle pop-in effects for UI panels using elastic easing, satisfying pulse animations for tile placement in the editor, and celebratory confetti bursts when completing a labyrinth. Keep all animations under 300ms except for special celebrations. The capybara should have charming idle animations (blinking, looking around) and distinct movement sprites for each direction.

## Component Selection

**Components**:
- **Dialog**: For publish flows, sign-in prompts, and results screens with custom styling to match pixel aesthetic
- **Card**: For labyrinth previews in the explore gallery, with hover effects revealing quick stats
- **Button**: Heavily customized with pixel-art borders and press-down effects, variants for primary (amber), secondary (sandstone), and destructive actions
- **Input/Textarea**: For labyrinth titles and descriptions, styled with subtle pixel-art borders
- **Tabs**: For switching between editor tools (Paint, Test, Validate, Publish) and profile sections
- **Badge**: For difficulty tags, completion status, and user achievements with rounded corners
- **Select/Dropdown**: For filters (difficulty, tags, sort order) with custom arrow icons
- **Tooltip**: For tool palette descriptions and control hints
- **Progress**: For completion rate bars in stats
- **Separator**: Pixel-art dividers between sections
- **ScrollArea**: For leaderboards and long lists of labyrinths

**Customizations**:
- Custom grid component for the labyrinth editor with pixel-perfect 32×32 tile rendering
- Custom capybara sprite component with directional variants and animation states
- Custom tile palette component with drag-to-paint functionality
- Custom timer display with millisecond precision and retro 7-segment-style numbers
- Custom leaderboard table with alternating row colors and rank badges

**States**:
- Buttons have distinct pixel-art press effect (1-2px downward shift) and color darkening on active
- Input fields highlight with amber border on focus
- Tiles in the editor show preview on hover before placement
- Capybara has idle, walking (4-frame), hit (flash red), and victory (jump) animation states
- Labyrinth cards scale slightly (1.02x) and lift (shadow increase) on hover

**Icon Selection**:
- Use Phosphor Icons in regular weight for all UI icons (Plus, Play, Pencil, Trophy, User, etc.)
- Keep icons consistent with 24px size for primary actions, 16px for inline/secondary
- Mix icons with occasional pixel-art custom icons for game-specific elements (key, gate, spike)

**Spacing**:
- Base spacing unit: 4px (Tailwind's default scale)
- Card padding: p-4 (16px) for compact cards, p-6 (24px) for detail views
- Section gaps: gap-6 (24px) between major sections, gap-4 (16px) between related items
- Button padding: px-6 py-3 (24px/12px) for primary CTAs, px-4 py-2 for secondary
- Grid gaps in explore gallery: gap-4 (16px) for dense browsing

**Mobile**:
- Editor switches to single-column layout with tile palette as a collapsible drawer at bottom
- Grid canvas scales to fit screen width (maintain aspect ratio, enable pinch-zoom)
- Gameplay uses larger touch targets (48×48px minimum) for directional controls or virtual D-pad overlay
- Leaderboards switch from table to card list format
- Navigation collapses to hamburger menu with side drawer
- Stats display in stacked vertical layout instead of horizontal
