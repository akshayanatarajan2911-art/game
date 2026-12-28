/**
 * Central game state definitions and store for BOAT SPRINT (G0253).
 */

export const GAME_STATES = Object.freeze({
  MENU: "menu",
  READY: "ready",
  PLAYING: "playing",
  PAUSED: "paused",
  LEVEL_COMPLETE: "level_complete",
  GAME_OVER: "game_over",
});

export function createInitialState() {
  return {
    phase: GAME_STATES.MENU,
    currentLevel: 1,
    score: 0,
    timeRemaining: 60,
    elapsedTime: 0,
    collisions: 0,
    bestScores: { 1: 0, 2: 0 },
    completedLevels: { 1: false, 2: false },
    settings: {
      sfxEnabled: true,
      musicEnabled: true,
    },
    boat: {
      x: 110,
      y: 300,
      vx: 0,
      vy: 0,
      angle: 0,
      speed: 0,
      width: 44,
      height: 22,
      radius: 16,
      hitCooldown: 0,
    },
    objectives: {
      steps: [],
      currentStep: 0,
      targets: [],
      allComplete: false,
    },
    levelData: null,
  };
}
