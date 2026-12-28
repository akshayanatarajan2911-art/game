/**
 * BOAT SPRINT (G0253)
 * Main coordinator connecting state, input, physics, renderer and UI menus.
 */

import { GAME_STATES, createInitialState } from "./src/state.js";
import { InputManager } from "./src/input.js";
import { GameRenderer } from "./src/renderer.js";
import { clamp, pointInRect, resolveCircleRectPush, circleIntersectsCircle, circleIntersectsRect } from "./src/physics.js";
import { createLevelData } from "./src/levels.js";
import { AudioManager } from "./src/audio.js";
import { loadSavedProgress, saveProgress } from "./src/storage.js";

const canvas = document.getElementById("gameCanvas");
const state = createInitialState();
const input = new InputManager();
const renderer = new GameRenderer(canvas);
const audio = new AudioManager();

const saved = loadSavedProgress();
if (saved) {
  state.bestScores = saved.bestScores;
  state.completedLevels = saved.completedLevels;
  state.settings = saved.settings;
  audio.setSfxEnabled(state.settings.sfxEnabled);
  audio.setMusicEnabled(state.settings.musicEnabled);
}

const initialToggleSfx = document.getElementById("toggleSfx");
const initialToggleMusic = document.getElementById("toggleMusic");
if (initialToggleSfx) initialToggleSfx.checked = state.settings.sfxEnabled;
if (initialToggleMusic) initialToggleMusic.checked = state.settings.musicEnabled;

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

const menuBestL1 = document.getElementById("menuBestL1");
const menuBestL2 = document.getElementById("menuBestL2");

function refreshBestScoresUI() {
  if (menuBestL1) menuBestL1.textContent = String(state.bestScores[1] || 0);
  if (menuBestL2) menuBestL2.textContent = String(state.bestScores[2] || 0);
}

refreshBestScoresUI();

const pauseOverlay = document.getElementById("pauseOverlay");
const resultOverlay = document.getElementById("resultOverlay");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultScore = document.getElementById("resultScore");
const resultTime = document.getElementById("resultTime");
const resultHits = document.getElementById("resultHits");
const btnPause = document.getElementById("btnPause");
const btnRestartHud = document.getElementById("btnRestartHud");
const btnResume = document.getElementById("btnResume");
const btnRestartPause = document.getElementById("btnRestartPause");
const btnMenuPause = document.getElementById("btnMenuPause");
const btnNextLevel = document.getElementById("btnNextLevel");
const btnRetry = document.getElementById("btnRetry");
const btnMenuResult = document.getElementById("btnMenuResult");

function showOverlay(target) {
  [menuOverlay, instructionsOverlay, settingsOverlay, pauseOverlay, resultOverlay].forEach((el) => {
    if (el) el.classList.toggle("active", el === target);
  });
}

function showResultOverlay(isWin) {
  resultTitle.textContent = isWin ? `Level ${state.currentLevel} Completed!` : "Time's Up!";
  resultMessage.textContent = isWin
    ? (state.currentLevel === 1 ? "Ready for the Advanced Current Challenge?" : "You conquered both Boat Sprint courses!")
    : "The clock ran out. Try again and ride the currents!";
  resultScore.textContent = String(Math.round(state.score));
  resultTime.textContent = `${state.timeRemaining.toFixed(1)}s`;
  resultHits.textContent = String(state.collisions);
  btnNextLevel.style.display = isWin && state.currentLevel === 1 ? "block" : "none";
  showOverlay(resultOverlay);
}

function startLevel(levelNumber) {
  loadLevel(levelNumber);
  state.phase = GAME_STATES.PLAYING;
  audio.unlock();
  if (state.settings.musicEnabled) audio.startMusic();
  showOverlay(null);
}

function togglePause() {
  if (state.phase === GAME_STATES.PLAYING) {
    state.phase = GAME_STATES.PAUSED;
    showOverlay(pauseOverlay);
  } else if (state.phase === GAME_STATES.PAUSED) {
    state.phase = GAME_STATES.PLAYING;
    showOverlay(null);
  }
}

function returnToMenu() {
  state.phase = GAME_STATES.MENU;
  refreshBestScoresUI();
  showOverlay(menuOverlay);
}

function setSelectedLevel(level) {
  state.currentLevel = level;
  selectLevel1.classList.toggle("active", level === 1);
  selectLevel2.classList.toggle("active", level === 2);
}

selectLevel1.addEventListener("click", () => setSelectedLevel(1));
selectLevel2.addEventListener("click", () => setSelectedLevel(2));

function loadLevel(levelNumber) {
  state.currentLevel = levelNumber;
  state.levelData = createLevelData(levelNumber);
  state.boat.x = state.levelData.start.x;
  state.boat.y = state.levelData.start.y;
  state.boat.vx = 0;
  state.boat.vy = 0;
  state.boat.angle = state.levelData.start.angle;
  state.boat.speed = 0;
  state.boat.hitCooldown = 0;
  state.timeRemaining = state.levelData.timeLimit;
  state.elapsedTime = 0;
  state.collisions = 0;
  state.score = 0;
  state.objectives = {
    steps: (state.levelData.objectives.steps || []).map((s) => ({ ...s, completed: false })),
    currentStep: 0,
    targets: (state.levelData.objectives.targets || []).map((t) => ({ ...t, completed: false })),
    allComplete: false,
  };
}

loadLevel(1);

btnPlay.addEventListener("click", () => {
  loadLevel(state.currentLevel);
  state.phase = GAME_STATES.PLAYING;
  showOverlay(null);
});

btnInstructions.addEventListener("click", () => showOverlay(instructionsOverlay));
btnSettings.addEventListener("click", () => showOverlay(settingsOverlay));
btnCloseInstructions.addEventListener("click", () => showOverlay(menuOverlay));
btnCloseSettings.addEventListener("click", () => {
  state.settings.sfxEnabled = toggleSfx.checked;
  state.settings.musicEnabled = toggleMusic.checked;
  audio.setSfxEnabled(state.settings.sfxEnabled);
  audio.setMusicEnabled(state.settings.musicEnabled);
  saveProgress(state);
  showOverlay(menuOverlay);
});

btnPause.addEventListener("click", togglePause);
btnRestartHud.addEventListener("click", () => startLevel(state.currentLevel));
btnResume.addEventListener("click", togglePause);
btnRestartPause.addEventListener("click", () => startLevel(state.currentLevel));
btnMenuPause.addEventListener("click", returnToMenu);
btnNextLevel.addEventListener("click", () => startLevel(2));
btnRetry.addEventListener("click", () => startLevel(state.currentLevel));
btnMenuResult.addEventListener("click", returnToMenu);

input.onPauseToggle = togglePause;
input.onRestart = () => {
  if (state.phase === GAME_STATES.PLAYING || state.phase === GAME_STATES.PAUSED || state.phase === GAME_STATES.GAME_OVER || state.phase === GAME_STATES.LEVEL_COMPLETE) {
    startLevel(state.currentLevel);
  }
};
input.onStart = () => {
  if (state.phase === GAME_STATES.MENU) {
    startLevel(state.currentLevel);
  }
};

input.attach();

let lastTime = performance.now();

function updateGates(dt) {
  if (!state.levelData?.gates) return;
  for (const gate of state.levelData.gates) {
    if (gate.axis === "y") {
      gate.y += gate.speed * gate.dir * dt;
      if (gate.y <= gate.min) {
        gate.y = gate.min;
        gate.dir = 1;
      } else if (gate.y + gate.h >= gate.max + gate.h) {
        gate.y = gate.max;
        gate.dir = -1;
      }
    } else {
      gate.x += gate.speed * gate.dir * dt;
      if (gate.x <= gate.min) {
        gate.x = gate.min;
        gate.dir = 1;
      } else if (gate.x + gate.w >= gate.max + gate.w) {
        gate.x = gate.max;
        gate.dir = -1;
      }
    }
  }
}

function updateBoatPhysics(dt) {
  const move = input.getMovementVector();
  const boat = state.boat;
  const accel = 540;
  const drag = 2.6;
  const maxSpeed = 270;

  if (move.x !== 0 || move.y !== 0) {
    boat.vx += move.x * accel * dt;
    boat.vy += move.y * accel * dt;
  }

  // Apply directional water current forces
  if (state.levelData?.currents) {
    for (const current of state.levelData.currents) {
      if (pointInRect(boat.x, boat.y, current)) {
        boat.vx += current.fx * dt;
        boat.vy += current.fy * dt;
      }
    }
  }

  // Water resistance / momentum decay
  const damping = Math.exp(-drag * dt);
  boat.vx *= damping;
  boat.vy *= damping;

  // Clamp top speed
  const speed = Math.hypot(boat.vx, boat.vy);
  if (speed > maxSpeed) {
    const scale = maxSpeed / speed;
    boat.vx *= scale;
    boat.vy *= scale;
    boat.speed = maxSpeed;
  } else {
    boat.speed = speed;
  }

  boat.x = clamp(boat.x + boat.vx * dt, 34, canvas.width - 34);
  boat.y = clamp(boat.y + boat.vy * dt, 58, canvas.height - 58);

  if (boat.x <= 34 || boat.x >= canvas.width - 34) boat.vx *= -0.35;
  if (boat.y <= 58 || boat.y >= canvas.height - 58) boat.vy *= -0.35;

  if (boat.speed > 12) {
    const targetAngle = Math.atan2(boat.vy, boat.vx);
    let diff = targetAngle - boat.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    boat.angle += diff * Math.min(1, dt * 10);
  }

  if (boat.hitCooldown > 0) {
    boat.hitCooldown = Math.max(0, boat.hitCooldown - dt);
  }

  // Static obstacle collisions
  if (state.levelData?.obstacles) {
    for (const obs of state.levelData.obstacles) {
      if (resolveCircleRectPush(boat, obs) && boat.hitCooldown <= 0) {
        boat.hitCooldown = 0.45;
        state.collisions += 1;
        audio.playCollision();
      }
    }
  }
  // Moving gate collisions
  if (state.levelData?.gates) {
    for (const gate of state.levelData.gates) {
      if (resolveCircleRectPush(boat, gate) && boat.hitCooldown <= 0) {
        boat.hitCooldown = 0.45;
        state.collisions += 1;
      }
    }
  }

  // Dynamic hazard collisions (circle vs circle with knockback)
  if (state.levelData?.hazards) {
    for (const h of state.levelData.hazards) {
      if (circleIntersectsCircle(boat.x, boat.y, boat.radius, h.x, h.y, h.r)) {
        const dx = boat.x - h.x;
        const dy = boat.y - h.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = boat.radius + h.r - dist;
        boat.x = clamp(boat.x + nx * overlap, 34, canvas.width - 34);
        boat.y = clamp(boat.y + ny * overlap, 58, canvas.height - 58);
        boat.vx = nx * 210;
        boat.vy = ny * 210;
        if (boat.hitCooldown <= 0) {
          boat.hitCooldown = 0.65;
          state.collisions += 1;
        }
      }
    }
  }
}

const hud = document.getElementById("hud");
const hudLevel = document.getElementById("hudLevel");
const hudTime = document.getElementById("hudTime");
const hudScore = document.getElementById("hudScore");
const hudProgress = document.getElementById("hudProgress");

function updateHud() {
  const showHud =
    state.phase === GAME_STATES.PLAYING ||
    state.phase === GAME_STATES.PAUSED ||
    state.phase === GAME_STATES.READY;
  hud.classList.toggle("hidden", !showHud);

  hudLevel.textContent = String(state.currentLevel);
  hudTime.textContent = `${state.timeRemaining.toFixed(1)}s`;
  hudScore.textContent = String(Math.round(state.score));

  if (state.currentLevel === 2) {
    const done = state.objectives.targets.filter((t) => t.completed).length;
    const total = state.objectives.targets.length || 2;
    hudProgress.textContent = `Targets ${done}/${total}`;
  } else {
    const done = state.objectives.currentStep;
    const total = state.objectives.steps.length || 2;
    hudProgress.textContent = `Step ${done}/${total}`;
  }
}

function updateObjectives() {
  const boat = state.boat;
  const obj = state.objectives;

  if (state.currentLevel === 1) {
    const active = obj.steps[obj.currentStep];
    if (active && circleIntersectsCircle(boat.x, boat.y, boat.radius, active.x, active.y, active.r)) {
      active.completed = true;
      obj.currentStep += 1;
      state.score += 250;
      audio.playCheckpoint();
      if (obj.currentStep >= obj.steps.length) {
        obj.allComplete = true;
      }
    }
  } else if (state.currentLevel === 2) {
    let completedCount = 0;
    for (const target of obj.targets) {
      if (!target.completed && circleIntersectsCircle(boat.x, boat.y, boat.radius, target.x, target.y, target.r)) {
        target.completed = true;
        state.score += 350;
      }
      if (target.completed) completedCount += 1;
    }
    obj.allComplete = obj.targets.length > 0 && completedCount === obj.targets.length;
  }

  // Finish-line detection only when all objectives are complete
  if (state.levelData?.finish && circleIntersectsRect(boat.x, boat.y, boat.radius, state.levelData.finish)) {
    if (obj.allComplete) {
      const timeBonus = Math.round(state.timeRemaining * 15);
      const penalty = state.collisions * 35;
      state.score = Math.max(0, state.score + 500 + timeBonus - penalty);
      state.completedLevels[state.currentLevel] = true;
      if (state.score > (state.bestScores[state.currentLevel] || 0)) {
        state.bestScores[state.currentLevel] = state.score;
        refreshBestScoresUI();
      }
      saveProgress(state);
      state.phase = GAME_STATES.LEVEL_COMPLETE;
      audio.playVictory();
      showResultOverlay(true);
    } else {
      // Gently push boat back so finish line cannot be crossed prematurely
      boat.x = Math.min(boat.x, state.levelData.finish.x - boat.radius - 2);
      boat.vx = Math.min(boat.vx, -90);
    }
  }
}

function updateDynamicCurrents() {
  if (!state.levelData?.currents) return;
  for (let i = 0; i < state.levelData.currents.length; i++) {
    const c = state.levelData.currents[i];
    if (!c.variable) continue;
    const wave = 0.72 + 0.55 * Math.sin(state.elapsedTime * 1.1 + i * 1.7);
    c.fx = c.baseFx * wave;
    c.fy = c.baseFy * Math.cos(state.elapsedTime * 0.9 + i * 1.2);
  }
}

function updateHazards(dt) {
  if (!state.levelData?.hazards) return;
  for (const h of state.levelData.hazards) {
    h.x += h.vx * dt;
    h.y += h.vy * dt;
    if (h.minX !== undefined && (h.x < h.minX || h.x > h.maxX)) {
      h.x = clamp(h.x, h.minX, h.maxX);
      h.vx *= -1;
    }
    if (h.minY !== undefined && (h.y < h.minY || h.y > h.maxY)) {
      h.y = clamp(h.y, h.minY, h.maxY);
      h.vy *= -1;
    }
  }
}

function update(dt) {
  if (state.phase !== GAME_STATES.PLAYING) return;
  state.elapsedTime += dt;
  state.timeRemaining = Math.max(0, state.timeRemaining - dt);
  if (state.timeRemaining <= 0) {
    state.phase = GAME_STATES.GAME_OVER;
    audio.playGameOver();
    showResultOverlay(false);
    return;
  }
  updateDynamicCurrents();
  updateGates(dt);
  updateHazards(dt);
  updateBoatPhysics(dt);
  updateObjectives();
}

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);
  updateHud();
  renderer.renderFrame(state, dt);
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
