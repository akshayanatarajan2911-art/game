# BOAT SPRINT — G0253

A polished, single-screen 2D boat racing game built with **HTML5, CSS3, JavaScript, and HTML5 Canvas**. Navigate directional water currents, dodge rocks, floating barriers, moving gates, and drifting hazards across two distinct courses before the clock runs out.

- **Game ID:** G0253
- **Category:** Racing / Vehicle
- **Difficulty:** Easy
- **Repository:** https://github.com/akshayanatarajan2911-art/game.git

## 1. Game Overview & Objective

Pilot a racing speedboat across sunlit lagoons and deep tidal straits. Complete each level's required navigation objectives to unlock the finish line and cross it with the highest score possible.

## 2. Technology Stack

- **HTML5** for semantic structure and Canvas stage.
- **CSS3** for responsive styling, HUD, and modal overlays.
- **JavaScript (ES Modules)** for modular gameplay architecture.
- **HTML5 Canvas 2D** for water rendering, sprites, currents, and particle effects.
- **requestAnimationFrame** for smooth delta-time game loop updates.
- **Web Audio API** for procedural sound effects and ambient background music.
- **localStorage** for persistent best scores, completed levels, and audio settings.

## 3. Features

- Two fully playable levels with distinct visual themes and layouts.
- Smooth boat physics with acceleration, water drag/friction, momentum, and banking rotation.
- Visible directional water currents (steady in Level 1, variable/oscillating in Level 2).
- Static obstacles (rocks and floating barriers) and animated moving gates.
- Dynamic drifting hazards in Level 2 with knockback collision response.
- Wake and water splash particle effects capped for steady frame rates.
- Complete game states: Menu, Playing, Paused, Level Completed, and Game Over.
- Separate Sound Effects (SFX) and Background Music toggles persisted to `localStorage`.
- Responsive interface that adapts cleanly to desktop and smaller screens.

## 4. Levels

### Level 1 — Current Challenge
- Beginner-friendly sunlit lagoon environment.
- Steady directional water currents.
- Static rocks, floating barriers, and vertical moving gates.
- **Two-step sequential objective:** clear **Checkpoint 1**, then **Checkpoint 2** to unlock the Finish Line.
- Time limit: `60s`.

### Level 2 — Advanced Current Challenge
- Deep tidal strait environment with darker slate shorelines.
- Stronger, oscillating water currents.
- Horizontal and vertical moving gates plus drifting spiked hazards.
- **Dual simultaneous targets:** clear **both Target A and Target B** (in any order) before the Finish Line unlocks. Premature finish-line crossings are blocked.
- Time limit: `70s`.

## 5. Controls

| Action | Keys |
| :--- | :--- |
| Move / Steer | `Arrow Keys` or `W` `A` `S` `D` |
| Pause / Resume | `P` or `Esc` |
| Restart Level | `R` |
| Start from Menu | `Enter` or `Space` |

## 6. Architecture & Folder Structure

```text
game/
├── index.html          # Game stage, HUD, and overlay screens
├── style.css           # Responsive styling and theme variables
├── script.js           # Main game loop, state wiring, and UI events
├── src/
│   ├── state.js        # Game state constants and initial state factory
│   ├── input.js        # Keyboard input manager
│   ├── physics.js      # Collision detection and resolution helpers
│   ├── renderer.js     # Canvas 2D rendering and wake particles
│   ├── levels.js       # Level 1 and Level 2 definitions
│   ├── audio.js        # Web Audio API SFX and music synthesizer
│   └── storage.js      # localStorage save/load helpers
└── README.md           # Project documentation
```

## 7. Physics, Collision & Scoring

- **Physics:** Directional input applies acceleration; water resistance exponentially damps velocity; top speed is clamped; water currents add directional force vectors while the boat is inside a current zone.
- **Collisions:** Circle-vs-rectangle push resolution for rocks, barriers, and moving gates; circle-vs-circle knockback resolution for drifting hazards; brief invulnerability cooldown prevents repeated hit spam.
- **Scoring:**
  - Level 1 checkpoint: `+250` each.
  - Level 2 target: `+350` each.
  - Finish line bonus: `+500`.
  - Time bonus: `timeRemaining * 15`.
  - Collision penalty: `-35` per hit.
  - Separate best scores are saved for Level 1 and Level 2 in `localStorage`.

## 8. Running Locally

Because the game uses ES modules (`<script type="module">`), serve the folder with any static HTTP server:

```bash
# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in a modern browser.

## 9. Deployment

The project is a pure static web app and can be deployed directly to **GitHub Pages**, **Netlify**, or **Vercel** with no build step required.

## 10. Known Limitations & Future Improvements

- Touch/on-screen joystick controls are not yet included for mobile devices.
- Optional future upgrades: ghost replays, time-trial leaderboards, additional courses, and customizable boat skins.

## 11. Credits

Developed as **BOAT SPRINT (G0253)** using vanilla HTML5, CSS3, JavaScript, and Canvas 2D.
