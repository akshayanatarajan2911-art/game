/**
 * Keyboard input handler with clean press/release tracking.
 */

export class InputManager {
  constructor() {
    this.keys = new Set();
    this.onPauseToggle = null;
    this.onRestart = null;
    this.onStart = null;

    this._handleKeyDown = (event) => {
      const code = event.code;
      if (
        code === "ArrowUp" ||
        code === "ArrowDown" ||
        code === "ArrowLeft" ||
        code === "ArrowRight" ||
        code === "Space"
      ) {
        event.preventDefault();
      }

      if (!event.repeat) {
        if (code === "KeyP" || code === "Escape") {
          this.onPauseToggle?.();
        } else if (code === "KeyR") {
          this.onRestart?.();
        } else if (code === "Enter" || code === "Space") {
          this.onStart?.();
        }
      }

      this.keys.add(code);
    };

    this._handleKeyUp = (event) => {
      this.keys.delete(event.code);
    };

    this._handleBlur = () => {
      this.keys.clear();
    };
  }

  attach() {
    window.addEventListener("keydown", this._handleKeyDown);
    window.addEventListener("keyup", this._handleKeyUp);
    window.addEventListener("blur", this._handleBlur);
  }

  detach() {
    window.removeEventListener("keydown", this._handleKeyDown);
    window.removeEventListener("keyup", this._handleKeyUp);
    window.removeEventListener("blur", this._handleBlur);
  }

  isPressed(code) {
    return this.keys.has(code);
  }

  getMovementVector() {
    let x = 0;
    let y = 0;
    if (this.isPressed("ArrowLeft") || this.isPressed("KeyA")) x -= 1;
    if (this.isPressed("ArrowRight") || this.isPressed("KeyD")) x += 1;
    if (this.isPressed("ArrowUp") || this.isPressed("KeyW")) y -= 1;
    if (this.isPressed("ArrowDown") || this.isPressed("KeyS")) y += 1;

    if (x !== 0 && y !== 0) {
      const inv = 1 / Math.SQRT2;
      x *= inv;
      y *= inv;
    }

    return { x, y };
  }
}
