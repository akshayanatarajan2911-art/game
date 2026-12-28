/**
 * localStorage persistence for BOAT SPRINT (G0253).
 */

const STORAGE_KEY = "boat_sprint_g0253_v1";

export function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      bestScores: {
        1: Number(parsed?.bestScores?.[1]) || 0,
        2: Number(parsed?.bestScores?.[2]) || 0,
      },
      completedLevels: {
        1: Boolean(parsed?.completedLevels?.[1]),
        2: Boolean(parsed?.completedLevels?.[2]),
      },
      settings: {
        sfxEnabled: parsed?.settings?.sfxEnabled !== false,
        musicEnabled: parsed?.settings?.musicEnabled !== false,
      },
    };
  } catch {
    return null;
  }
}

export function saveProgress(state) {
  try {
    const payload = {
      bestScores: state.bestScores,
      completedLevels: state.completedLevels,
      settings: state.settings,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}
