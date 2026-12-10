import Platform from "./platform.js";

export default class MovingPlatform extends Platform {

    direction = 1;

    constructor(x, y, w) {
        super(x, y, w);
    }

    move() {
        this.x += this.direction;

        if (this.x <= 0 || this.x + this.w >= width) {
            this.direction *= -1;
        }
    }
}