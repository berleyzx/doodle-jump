import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";
import Player from "./player.js";

let backgroundImg;
let climb = 0;
let best = 0;
let state = "ready";
let pads;
let player;
let playerImages;

const CAMERA_LINE = 260;

window.preload = function () {
    backgroundImg = loadImage("assets/background.png");

    playerImages = {
        standing: loadImage("assets/standing.png"),
        jumping: loadImage("assets/jumping.png"),
        left: loadImage("assets/left.png"),
        right: loadImage("assets/right.png")
    };
};

window.setup = function () {
    createCanvas(360, 600);
    resetGame();
};

window.draw = function() {
    if (state === "playing") {
        updateGame();
    }

    background(240);
    imageMode(CORNER);
    let scale = max(
    width / backgroundImg.width,
    height / backgroundImg.height
    );

    let sw = width / scale;
    let sh = height / scale;

    let sx = (backgroundImg.width - sw) / 2;
    let sy = (backgroundImg.height - sh) / 2;

image(
    backgroundImg,
    0, 0, width, height,
    sx, sy, sw, sh
);

    for (const pad of pads) {
        pad.show();
    }

    player.show();

    drawHud();

}



//scoreboard
function drawHud() {

    fill("black");
    textSize(16);

text("score: " + floor(climb), 14, 22);
text("Best: " + best, 14,42);

if (state === "ready") {
    text("press Space to start", 106, 240);
}

if (state === "over") {
    text("Game Over", 135, 210);
    text("Press Space to try again", 100, 240);
}
}
//start the game with space
window.keyPressed = function(event) {
    if (event.code === "Space" && !event.repeat && state !== "playing") {
        resetGame();
        state = "playing";
    }
     if (["ArrowLeft", "ArrowRight", "Space"]
        .includes(event.code)) {
        return false;
        }
};

//reset the game
function resetGame() {
    player = new Player(180, 440, playerImages);
    pads = [new Platform(125, 578, 110)];
    fillAbove();
    climb = 0;
}
//paltform
function fillAbove() {
    let top = pads[pads.length - 1];
    while (top.y > -30) {
        let x = constrain(
            top.x + random(-100, 100),
            8, width - 96
        );
        let y = top.y - random(64, 100);
        if (random() < 0.3) {
            top = new MovingPlatform(x, y, 88);
        } else {
            top = new Platform(x, y, 88);
        }

        pads.push(top);
    }

}







function scrollIfNeeded() {

    if (player.y < CAMERA_LINE) {

        let shift = CAMERA_LINE - player.y;

        player.y = CAMERA_LINE;

        for (const pad of pads) {
            pad.y += shift;
        }

        climb += shift;

        best = max(best, floor(climb));
    }
}


// Update the game
function updateGame() {

    // Move moving platforms
    for (const pad of pads) {
        if (pad instanceof MovingPlatform) {
            pad.move();
        }
    }

    // Move the player
    const oldFoot = player.move();

    // Check landing
    let landing = null;

    for (const pad of pads) {
        if (pad.catches(player, oldFoot)) {
            landing = pad;
        }
    }

    if (landing !== null) {
        player.bounce(landing);
    }

    // Scroll the scene
    scrollIfNeeded();

    // Generate new platforms
    fillAbove();

    // Remove old platforms
    pads = pads.filter(pad => pad.y < height + 24);

    // Detect game over
    if (player.y > height) {
        state = "over";
    }
}