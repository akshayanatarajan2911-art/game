/**
 * BOAT SPRINT (G0253)
 * Main coordinator connecting state, input, physics, renderer and UI menus.
 */

import { GAME_STATES, createInitialState } from "./src/state.js";
import { InputManager } from "./src/input.js";
import { GameRenderer } from "./src/renderer.js";
import { clamp } from "./src/physics.js";

const canvas = document.getElementById("gameCanvas");
const state = createInitialState();
const input = new InputManager();
const renderer = new GameRenderer(canvas);

// Menu DOM elements
const menuOverlay = document.getElementById("menuOverlay");
const instructionsOverlay = document.getElementById("instructionsOverlay");
const settingsOverlay = document.getElementById("settingsOverlay");

const btnPlay = document.getElementById("btnPlay");
const btnInstructions = document.getElementById("btnInstructions");
const btnSettings = document.getElementById("btnSettings");
const btnCloseInstructions = document.getElementById("btnCloseInstructions");
const btnCloseSettings = document.getElementById("btnCloseSettings");
const selectLevel1 = document.getElementById("selectLevel1");
const selectLevel2 = document.getElementById("selectLevel2");
const toggleSfx = document.getElementById("toggleSfx");
const toggleMusic = document.getElementById("toggleMusic");

function showOverlay(target) {
  [menuOverlay, instructionsOverlay, settingsOverlay].forEach((el) => {
    el.classList.toggle("active", el === target);
  });
}

function setSelectedLevel(level) {
  state.currentLevel = level;
  selectLevel1.classList.toggle("active", level === 1);
  selectLevel2.classList.toggle("active", level === 2);
}

selectLevel1.addEventListener("click", () => setSelectedLevel(1));
selectLevel2.addEventListener("click", () => setSelectedLevel(2));

btnPlay.addEventListener("click", () => {
  state.phase = GAME_STATES.PLAYING;
  showOverlay(null);
});

btnInstructions.addEventListener("click", () => showOverlay(instructionsOverlay));
btnSettings.addEventListener("click", () => showOverlay(settingsOverlay));
btnCloseInstructions.addEventListener("click", () => showOverlay(menuOverlay));
btnCloseSettings.addEventListener("click", () => {
  state.settings.sfxEnabled = toggleSfx.checked;
  state.settings.musicEnabled = toggleMusic.checked;
  showOverlay(menuOverlay);
});

input.attach();

let lastTime = performance.now();

function updateBoatControls(dt) {
  const move = input.getMovementVector();
  const boat = state.boat;
  const speed = 220;

  boat.x = clamp(boat.x + move.x * speed * dt, 34, canvas.width - 34);
  boat.y = clamp(boat.y + move.y * speed * dt, 58, canvas.height - 58);

  if (move.x !== 0 || move.y !== 0) {
    const targetAngle = Math.atan2(move.y, move.x);
    let diff = targetAngle - boat.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    boat.angle += diff * Math.min(1, dt * 12);
  }
}

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (state.phase === GAME_STATES.PLAYING) {
    updateBoatControls(dt);
  }

  renderer.renderFrame(state, dt);
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
