/**
 * BOAT SPRINT (G0253)
 * Entry point - Phase 01 initialization
 */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function initPlaceholder() {
  ctx.fillStyle = "#082f49";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f1f5f9";
  ctx.font = "700 42px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BOAT SPRINT", canvas.width / 2, canvas.height / 2 - 20);

  ctx.fillStyle = "#22d3ee";
  ctx.font = "500 18px 'Segoe UI', sans-serif";
  ctx.fillText("G0253 — Project Initialized", canvas.width / 2, canvas.height / 2 + 24);
}

initPlaceholder();
