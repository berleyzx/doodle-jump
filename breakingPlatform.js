
import Platform from "./platform.js";

export default class BreakingPlatform extends Platform {
    constructor(x, y, w) {
        super(x, y, w);
        this.broken = false;
    }

    show() {
        if (!this.broken) {
            fill("#b66b45");
            rect(this.x, this.y, this.w, 12, 4);
        }
    }

    break() {
        this.broken = true;
    }
}
