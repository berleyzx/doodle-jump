let climb = 0;
let best = 0;
let state = "ready";
//in scrollIfNeeded(climb += shift; best = max(best, floor(climb)); 

//scoreboard
function draw() {

    fill("black");
    textSize(16);

text("score: " + floor(climb), 14, 22);
text("Best: " + best, 14,42);

if (state === "ready") {
    text("press Space to start", 106, 240);
}

if (state === "over") {
    text("Press Space to try again", 100, 240);
}
}

//start the game with space
window.keyPressed = function(event) {
    if (event.code === "Space" && state !== "playing") {
        resetGame();
        state = "playing";
    }
};

//reset the game
function resetGame() {
    player = new Player(180, 260);
    pads = [new Platform(125, 398, 110)];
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
        top = new Platform(x, y, 88);
        pads.push(top);
    }

}