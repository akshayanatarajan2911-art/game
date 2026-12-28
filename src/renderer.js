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

    // Precomputed decorative glints so rendering stays smooth
    this.glints = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 137) % this.width,
      y: 68 + ((i * 73) % (this.height - 136)),
      phase: i * 0.9,
      size: 2 + (i % 3),
    }));

    // Wake and splash particles
    this.particles = [];
    this.wakeTimer = 0;
  }

  updateAndRenderWake(boat, dt) {
    this.wakeTimer += dt;
    if (boat.speed > 25 && this.wakeTimer >= 0.035) {
      this.wakeTimer = 0;
      const rearX = boat.x - Math.cos(boat.angle) * 24;
      const rearY = boat.y - Math.sin(boat.angle) * 24;
      this.particles.push({
        x: rearX + (Math.random() - 0.5) * 8,
        y: rearY + (Math.random() - 0.5) * 8,
        r: 4 + Math.random() * 4,
        alpha: 0.55,
        life: 0.48,
      });
      if (this.particles.length > 90) {
        this.particles.shift();
      }
    }

    const ctx = this.ctx;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.r += 24 * dt;
      p.alpha = Math.max(0, p.life * 1.1);
      ctx.save();
      ctx.strokeStyle = `rgba(224, 242, 254, ${p.alpha.toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  renderWaterBackground(level = 1) {
    const ctx = this.ctx;
    const isLevel2 = level === 2;

    // Base water gradient
    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    if (isLevel2) {
      grad.addColorStop(0, "#0b2545");
      grad.addColorStop(0.5, "#134074");
      grad.addColorStop(1, "#0b2545");
    } else {
      grad.addColorStop(0, "#0369a1");
      grad.addColorStop(0.5, "#0ea5e9");
      grad.addColorStop(1, "#0369a1");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Animated wave ribbons
    ctx.save();
    ctx.strokeStyle = isLevel2 ? "rgba(125, 211, 252, 0.14)" : "rgba(224, 242, 254, 0.22)";
    ctx.lineWidth = 2;
    const step = 44;
    for (let y = 64; y < this.height - 54; y += step) {
      ctx.beginPath();
      for (let x = 0; x <= this.width; x += 24) {
        const speed = isLevel2 ? 3.2 : 2.0;
        const offset = Math.sin(x * 0.02 + this.time * speed + y * 0.05) * (isLevel2 ? 5 : 3.5);
        if (x === 0) ctx.moveTo(x, y + offset);
        else ctx.lineTo(x, y + offset);
      }
      ctx.stroke();
    }

    // Sunlight glints
    for (const g of this.glints) {
      const alpha = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(this.time * 2.5 + g.phase));
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.size * 3.5, g.size * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Top and bottom shoreline banks
    this._renderShoreline(isLevel2);
    ctx.restore();
  }

  _renderShoreline(isLevel2) {
    const ctx = this.ctx;
    const bankH = 38;
    const bankColor = isLevel2 ? "#334155" : "#d6b87b";
    const grassColor = isLevel2 ? "#1e293b" : "#15803d";
    const foamColor = isLevel2 ? "rgba(186, 230, 253, 0.35)" : "rgba(255, 255, 255, 0.45)";

    // Top bank
    ctx.fillStyle = bankColor;
    ctx.fillRect(0, 0, this.width, bankH);
    ctx.fillStyle = grassColor;
    ctx.fillRect(0, 0, this.width, bankH - 12);

    // Bottom bank
    ctx.fillStyle = bankColor;
    ctx.fillRect(0, this.height - bankH, this.width, bankH);
    ctx.fillStyle = grassColor;
    ctx.fillRect(0, this.height - bankH + 12, this.width, bankH - 12);

    // Animated shoreline foam
    ctx.strokeStyle = foamColor;
    ctx.lineWidth = 3;
    for (const edgeY of [bankH + 2, this.height - bankH - 2]) {
      ctx.beginPath();
      for (let x = 0; x <= this.width; x += 20) {
        const wave = Math.sin(x * 0.04 + this.time * 3) * 2.5;
        if (x === 0) ctx.moveTo(x, edgeY + wave);
        else ctx.lineTo(x, edgeY + wave);
      }
      ctx.stroke();
    }

    // Subtle channel marker buoys along the top/bottom edges
    for (let x = 80; x < this.width; x += 160) {
      for (const y of [bankH + 10, this.height - bankH - 10]) {
        ctx.fillStyle = isLevel2 ? "#f59e0b" : "#ef4444";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  renderBoat(boat) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(boat.x, boat.y);
    ctx.rotate(boat.angle);

    // Subtle drop shadow on water
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.ellipse(-2, 5, 23, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hull
    ctx.fillStyle = boat.hitCooldown > 0 && Math.floor(this.time * 18) % 2 === 0
      ? "#ef4444"
      : "#f8fafc";
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.quadraticCurveTo(10, -13, -18, -11);
    ctx.lineTo(-22, -6);
    ctx.lineTo(-22, 6);
    ctx.lineTo(-18, 11);
    ctx.quadraticCurveTo(10, 13, 24, 0);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    // Racing stripe
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.moveTo(19, 0);
    ctx.lineTo(-14, -5);
    ctx.lineTo(-14, 5);
    ctx.closePath();
    ctx.fill();

    // Cockpit
    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.roundRect(-10, -5.5, 16, 11, 4);
    ctx.fill();
    ctx.fillStyle = "#bae6fd";
    ctx.beginPath();
    ctx.roundRect(-6, -3.5, 8, 7, 2.5);
    ctx.fill();

    // Outboard motor
    ctx.fillStyle = "#334155";
    ctx.fillRect(-26, -4, 6, 8);

    ctx.restore();
  }

  renderCurrents(currents) {
    const ctx = this.ctx;
    if (!currents) return;

    for (const c of currents) {
      ctx.save();
      ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
      ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(c.x, c.y, c.w, c.h, 14);
      ctx.fill();
      ctx.stroke();

      // Animated directional flow chevrons
      const angle = Math.atan2(c.fy, c.fx);
      const speed = Math.hypot(c.fx, c.fy) * 0.22;
      const offset = (this.time * speed) % 44;

      ctx.beginPath();
      ctx.roundRect(c.x + 2, c.y + 2, c.w - 4, c.h - 4, 12);
      ctx.clip();

      ctx.strokeStyle = "rgba(224, 242, 254, 0.7)";
      ctx.lineWidth = 2.5;
      const cols = Math.ceil(c.w / 44) + 2;
      const rows = Math.ceil(c.h / 36) + 1;
      for (let r = 0; r < rows; r++) {
        for (let col = -1; col < cols; col++) {
          const px = c.x + col * 44 + offset;
          const py = c.y + 18 + r * 36;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.moveTo(-7, -6);
          ctx.lineTo(5, 0);
          ctx.lineTo(-7, 6);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  renderObstacles(obstacles) {
    const ctx = this.ctx;
    if (!obstacles) return;

    for (const obs of obstacles) {
      ctx.save();
      if (obs.type === "rock") {
        const cx = obs.x + obs.w / 2;
        const cy = obs.y + obs.h / 2;
        ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
        ctx.beginPath();
        ctx.ellipse(cx + 3, cy + 6, obs.w * 0.5, obs.h * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 18);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#334155";
        ctx.stroke();

        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.roundRect(obs.x + 8, obs.y + 7, obs.w * 0.55, obs.h * 0.42, 10);
        ctx.fill();
      } else {
        // Floating striped barrier
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 6);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#7c2d12";
        ctx.stroke();

        ctx.fillStyle = "#fef3c7";
        if (obs.w >= obs.h) {
          for (let x = obs.x + 10; x < obs.x + obs.w - 10; x += 24) {
            ctx.fillRect(x, obs.y + 3, 10, obs.h - 6);
          }
        } else {
          for (let y = obs.y + 10; y < obs.y + obs.h - 10; y += 24) {
            ctx.fillRect(obs.x + 3, y, obs.w - 6, 10);
          }
        }
      }
      ctx.restore();
    }
  }

  renderGates(gates) {
    const ctx = this.ctx;
    if (!gates) return;

    for (const g of gates) {
      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.roundRect(g.x + 3, g.y + 5, g.w, g.h, 6);
      ctx.fill();

      ctx.fillStyle = "#e11d48";
      ctx.beginPath();
      ctx.roundRect(g.x, g.y, g.w, g.h, 6);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#881337";
      ctx.stroke();

      ctx.fillStyle = "#ffe4e6";
      if (g.axis === "y") {
        ctx.fillRect(g.x + 4, g.y + 8, g.w - 8, 8);
        ctx.fillRect(g.x + 4, g.y + g.h - 16, g.w - 8, 8);
      } else {
        ctx.fillRect(g.x + 8, g.y + 4, 8, g.h - 8);
        ctx.fillRect(g.x + g.w - 16, g.y + 4, 8, g.h - 8);
      }
      ctx.restore();
    }
  }

  renderFinishLine(finish, unlocked = true) {
    const ctx = this.ctx;
    if (!finish) return;

    ctx.save();
    const cell = 14;
    const cols = Math.ceil(finish.w / cell);
    const rows = Math.ceil(finish.h / cell);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? "#ffffff" : "#0f172a";
        ctx.fillRect(
          finish.x + c * cell,
          finish.y + r * cell,
          Math.min(cell, finish.w - c * cell),
          Math.min(cell, finish.h - r * cell)
        );
      }
    }

    ctx.strokeStyle = unlocked ? "#10b981" : "#f59e0b";
    ctx.lineWidth = 4;
    ctx.strokeRect(finish.x - 2, finish.y - 2, finish.w + 4, finish.h + 4);

    ctx.fillStyle = unlocked ? "#10b981" : "#f59e0b";
    ctx.font = "700 11px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(unlocked ? "FINISH" : "LOCKED", finish.x + finish.w / 2, finish.y - 10);
    ctx.restore();
  }

  renderObjectives(objectives, level) {
    const ctx = this.ctx;
    if (!objectives) return;

    const pulse = 1 + 0.12 * Math.sin(this.time * 5);

    if (level === 1 && objectives.steps) {
      objectives.steps.forEach((step, idx) => {
        const isCurrent = idx === objectives.currentStep && !step.completed;
        ctx.save();
        ctx.beginPath();
        ctx.arc(step.x, step.y, step.r * (isCurrent ? pulse : 1), 0, Math.PI * 2);
        if (step.completed) {
          ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
          ctx.strokeStyle = "#10b981";
        } else if (isCurrent) {
          ctx.fillStyle = "rgba(245, 158, 11, 0.28)";
          ctx.strokeStyle = "#fbbf24";
        } else {
          ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
          ctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
        }
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#f8fafc";
        ctx.font = "800 13px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(step.completed ? "✓" : String(idx + 1), step.x, step.y);
        ctx.restore();
      });
    }

    if (level === 2 && objectives.targets) {
      for (const target of objectives.targets) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(target.x, target.y, target.r * (target.completed ? 1 : pulse), 0, Math.PI * 2);
        ctx.fillStyle = target.completed ? "rgba(16, 185, 129, 0.28)" : "rgba(34, 211, 238, 0.28)";
        ctx.strokeStyle = target.completed ? "#10b981" : "#22d3ee";
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#f8fafc";
        ctx.font = "800 14px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(target.completed ? "✓" : target.id, target.x, target.y);
        ctx.restore();
      }
    }
  }

  renderHazards(hazards) {
    const ctx = this.ctx;
    if (!hazards) return;

    for (const h of hazards) {
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(this.time * 2.5);

      // Spiked drifting buoy/mine
      ctx.fillStyle = "#7f1d1d";
      ctx.strokeStyle = "#fca5a5";
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (h.r - 2), Math.sin(a) * (h.r - 2));
        ctx.lineTo(Math.cos(a) * (h.r + 7), Math.sin(a) * (h.r + 7));
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, h.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  renderFrame(state, dt) {
    this.time += dt;
    this.clear();
    this.renderWaterBackground(state.currentLevel);
    if (state.levelData) {
      this.renderCurrents(state.levelData.currents);
      this.renderFinishLine(state.levelData.finish, state.objectives.allComplete);
      this.renderObjectives(state.objectives, state.currentLevel);
      this.renderObstacles(state.levelData.obstacles);
      this.renderGates(state.levelData.gates);
      this.renderHazards(state.levelData.hazards);
    }
    this.updateAndRenderWake(state.boat, dt);
    this.renderBoat(state.boat);
  }
}
