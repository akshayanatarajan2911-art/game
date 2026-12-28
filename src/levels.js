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
      obstacles: [],
      gates: [],
      hazards: [],
      objectives: {
        mode: "dual",
        targets: [],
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
    obstacles: [],
    gates: [],
    hazards: [],
    objectives: {
      mode: "sequential",
      steps: [],
      currentStep: 0,
    },
  };
}
