/**
 * BOAT SPRINT (G0253)
 * Main coordinator connecting state, input, physics and renderer modules.
 */

import { createInitialState } from "./src/state.js";
import { InputManager } from "./src/input.js";
import { GameRenderer } from "./src/renderer.js";

const canvas = document.getElementById("gameCanvas");
const state = createInitialState();
const input = new InputManager();
const renderer = new GameRenderer(canvas);

input.attach();

let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  renderer.renderFrame(state, dt);
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
