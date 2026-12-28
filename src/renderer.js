/**
 * Canvas 2D renderer module for BOAT SPRINT.
 */

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.width = canvas.width;
    this.height = canvas.height;
    this.time = 0;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  renderWaterBackground(level = 1) {
    const ctx = this.ctx;
    const isLevel2 = level === 2;

    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    if (isLevel2) {
      grad.addColorStop(0, "#0b2545");
      grad.addColorStop(0.5, "#134074");
      grad.addColorStop(1, "#0b2545");
    } else {
      grad.addColorStop(0, "#0369a1");
      grad.addColorStop(0.5, "#0284c7");
      grad.addColorStop(1, "#075985");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle animated wave lines
    ctx.save();
    ctx.strokeStyle = isLevel2 ? "rgba(125, 211, 252, 0.12)" : "rgba(224, 242, 254, 0.16)";
    ctx.lineWidth = 2;
    const step = 48;
    for (let y = 24; y < this.height; y += step) {
      ctx.beginPath();
      for (let x = 0; x <= this.width; x += 24) {
        const offset = Math.sin(x * 0.02 + this.time * 2 + y * 0.05) * 4;
        if (x === 0) ctx.moveTo(x, y + offset);
        else ctx.lineTo(x, y + offset);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  renderFrame(state, dt) {
    this.time += dt;
    this.clear();
    this.renderWaterBackground(state.currentLevel);

    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = "rgba(241, 245, 249, 0.9)";
    ctx.font = "700 28px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BOAT SPRINT — Architecture Ready", this.width / 2, this.height / 2);
    ctx.restore();
  }
}
