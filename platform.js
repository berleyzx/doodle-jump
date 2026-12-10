export default class Platform {

    constructor(x, y, w) {
        this.x = x;
        this.y = y;
        this.w = w;
    }

    show() {
        fill("#A8D5BA");
        stroke("#A8D5BA")
        rect(this.x, this.y, this.w, 12)

    }



 catches(player, oldFoot) {
        return player.vy > 0 &&
            oldFoot <= this.y &&
            player.y + player.h >= this.y &&
            player.x + player.w > this.x &&
            player.x < this.x + this.w;
    }
}