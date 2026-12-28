/**
 * Level definitions for BOAT SPRINT (G0253).
 * Both Level 1 and Level 2 are defined with distinct layouts and challenges.
 */

export function createLevelData(levelNumber) {
  if (levelNumber === 2) {
    return {
      number: 2,
      name: "Advanced Current Challenge",
      timeLimit: 70,
      start: { x: 84, y: 300, angle: 0 },
      finish: { x: 878, y: 215, w: 38, h: 170 },
      currents: [
        { x: 170, y: 80, w: 220, h: 130, fx: 210, fy: -40, baseFx: 210, baseFy: -40, variable: true },
        { x: 250, y: 375, w: 230, h: 140, fx: -175, fy: -70, baseFx: -175, baseFy: -70, variable: true },
        { x: 520, y: 180, w: 210, h: 210, fx: 195, fy: 95, baseFx: 195, baseFy: 95, variable: true },
      ],
      obstacles: [
        { type: "rock", x: 185, y: 245, w: 58, h: 52 },
        { type: "rock", x: 430, y: 120, w: 62, h: 54 },
        { type: "barrier", x: 465, y: 290, w: 120, h: 22 },
        { type: "rock", x: 645, y: 420, w: 56, h: 52 },
        { type: "barrier", x: 745, y: 165, w: 24, h: 120 },
      ],
      gates: [
        { x: 350, y: 120, w: 20, h: 125, axis: "y", min: 55, max: 390, speed: 125, dir: 1 },
        { x: 560, y: 260, w: 120, h: 20, axis: "x", min: 480, max: 730, speed: 115, dir: -1 },
      ],
      hazards: [
        { x: 280, y: 150, r: 16, vx: 0, vy: 115, minY: 75, maxY: 315 },
        { x: 545, y: 420, r: 16, vx: 110, vy: 0, minX: 465, maxX: 735 },
      ],
      objectives: {
        mode: "dual",
        targets: [
          { id: "A", label: "Target A", x: 310, y: 115, r: 28, completed: false },
          { id: "B", label: "Target B", x: 655, y: 465, r: 28, completed: false },
        ],
      },
    };
  }

  return {
    number: 1,
    name: "Current Challenge",
    timeLimit: 60,
    start: { x: 90, y: 300, angle: 0 },
    finish: { x: 874, y: 205, w: 38, h: 190 },
    currents: [
      { x: 190, y: 105, w: 260, h: 130, fx: 155, fy: 15, baseFx: 155, baseFy: 15, variable: false },
      { x: 430, y: 350, w: 270, h: 130, fx: 140, fy: -30, baseFx: 140, baseFy: -30, variable: false },
    ],
    obstacles: [
      { type: "rock", x: 270, y: 265, w: 64, h: 54 },
      { type: "barrier", x: 410, y: 175, w: 22, h: 110 },
      { type: "rock", x: 560, y: 115, w: 58, h: 52 },
      { type: "barrier", x: 685, y: 315, w: 22, h: 120 },
    ],
    gates: [
      { x: 335, y: 110, w: 20, h: 120, axis: "y", min: 55, max: 400, speed: 95, dir: 1 },
      { x: 605, y: 310, w: 20, h: 120, axis: "y", min: 65, max: 400, speed: 110, dir: -1 },
    ],
    hazards: [],
    objectives: {
      mode: "sequential",
      steps: [
        { id: "CP1", label: "Checkpoint 1", x: 325, y: 145, r: 30, completed: false },
        { id: "CP2", label: "Checkpoint 2", x: 660, y: 430, r: 30, completed: false },
      ],
      currentStep: 0,
    },
  };
}
