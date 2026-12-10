const GRAVITY = 0.36;
const JUMP_SPEED = -11;

export default class Player {

    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 40;
        this.h = 50;
        this.vy = 0;
    }

    show(){
        fill("purple");
        rect(this.x, this.y, this.w, this.h);
    }

    move() {
        if (keyIsDown(LEFT_ARROW)) {
            this.x -= 4.4;
        }
        if (keyIsDown(RIGHT_ARROW)) {
            this.x += 4.4;
        }

        if (this.x > width) {
            this.x = -this.w;
        }

        if (this.x + this.w < 0) {
            this.x = width;
        }

        let oldFoot = this.y + this.h;

        this.vy += GRAVITY;
        this.y += this.vy;

        return oldFoot;
    }

    bounce(pad) {
        this.y = pad.y - this.h;
        this.vy = JUMP_SPEED;
    }
}
            
