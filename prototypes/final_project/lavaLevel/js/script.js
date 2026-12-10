/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * “Sabotage” is a series of exploration and adventure levels where you, 
 * the Traveler, must collect tokens to progress. 
 * You will start in the Underground, move through the Underwater, 
 * reach the Surface and rise into Space. You will fight for your 
 * survival as everything around you becomes a threat.
 * 
 * Ultimately, on the final level, Space, the tokens you collected 
 * to survive become too heavy to carry, causing you to crash right back 
 * where you started in the Underground. This prototype is my take on 
 * self sabotage and greed: taking things that have never belonged to you 
 * destroys the balance and leads to your own downfall. You were stuck in 
 * a loop of your own making from the start.
 * 
 * In the first level, Underground, you must avoid the dripping lava 
 * and lava pits. Remember to collect the cyan tokens, otherwise you 
 * can’t access the next level.
 */

"use strict";

// The image 
let lavaLevelImg;

// text
let welcomeString = "Welcome to the Underground!"
let gameString = "Collect all the cyan tokens to unlock the exit. Beware of the lava!";
let endString = "EXIT -->";

// Lava Level 

const traveler = {
    fill: ('black'),
    // position
    x: 80,
    y: 700,
    size: 100,
    // movement - does not move at first
    velocity: {
        x: 0,
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

// LAVA LEVEL 
const wallGround = {
    fill: ("#0f0902"),
    x: 0,
    y: 700,
    width: 1400,
    height: 200,
}

const wallCeilling = {
    fill: ("#000000"),
    x: 0,
    y: 0,
    width: 1400,
    height: 50,
}

const lava1 = {
    fill: ("#f13a08"),
    x: 200,
    y: 700,
    width: 200,
    height: 150,
}

const lava2 = {
    fill: ("#f13a08"),
    x: 600,
    y: 700,
    width: 150,
    height: 100,
}

const lava3 = {
    fill: ("#f13a08"),
    x: 900,
    y: 700,
    width: 80,
    height: 150,
}

const lava4 = {
    fill: ("#f13a08"),
    x: 1200,
    y: 700,
    width: 150,
    height: 120,
}

const block1 = {
    fill: ("#fff704"),
    x: 350,
    y: 500,
    width: 100,
    height: 30,
}

const block2 = {
    fill: ("#fff704"),
    x: 10,
    y: 300,
    width: 150,
    height: 30,
}

const block3 = {
    fill: ("#fff704"),
    x: 650,
    y: 250,
    width: 150,
    height: 30,
}

const block4 = {
    fill: ("#fff704"),
    x: 1300,
    y: 50,
    width: 100,
    height: 30,
}

const block5 = {
    fill: ("#fff704"),
    x: 800,
    y: 550,
    width: 100,
    height: 30,
}

const block6 = {
    fill: ("#fff704"),
    x: 1200,
    y: 250,
    width: 200,
    height: 30,
}

let tokens = [
    { x: 80, y: 250, size: 30, fill: ("#0bc8ed") },
    { x: 400, y: 450, size: 30, fill: ("#0bc8ed") },
    { x: 720, y: 310, size: 30, fill: ("#0bc8ed") },
    { x: 1080, y: 650, size: 30, fill: ("#0bc8ed") },
    { x: 1300, y: 350, size: 30, fill: ("#0bc8ed") }
]

// lava  drops 
let drops = [];

// time between the drops
let dropDelay = 0.5 * 1000; // not too many, not too fast

// creates and returns a randomized lava drop that will fall down the ceilling (appear further on top)
function createRain() {
    const newDrop = {
        x: random(0, width),
        y: -50,
        size: random(10, 30),
        fill: ("#ed240a"),
    };
    return newDrop;
}

// adds a drop to the array 
function addDrop() {
    //create and add a drop
    const drop = createRain();
    drops.push(drop);
    // new timeout 
    setTimeout(addDrop, dropDelay);
}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1400, 900);

    lavaLevelImg = await loadImage("assets/images/lava_Level.jpeg");

    setTimeout(addDrop, dropDelay);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#937d6e");

    image(lavaLevelImg, 0, 0);

    forceGravity();
    forceLand();
    // walls - draw ground and ceiling
    drawWall(wallGround);
    drawWall(wallCeilling);
    // lava 
    createLava(lava1);
    createLava(lava2);
    createLava(lava3);
    createLava(lava4);
    // blocks
    createBlock(block1);
    createBlock(block2);
    createBlock(block3);
    createBlock(block4);
    createBlock(block5);
    createBlock(block6);
    // lava drops 
    for (let drop of drops) {
        // block x drop 
        overlapBlockDrop(block1, drop);
        overlapBlockDrop(block2, drop);
        overlapBlockDrop(block3, drop);
        overlapBlockDrop(block4, drop);
        overlapBlockDrop(block5, drop);
        overlapBlockDrop(block6, drop);
        overlapDrop(traveler, drop);
        fallDrop(drop);
        drawDrops(drop);
    }

    for (const token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    // text to display
    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(30);
    text(welcomeString, width / 2, 100);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(35);
    text(gameString, width / 2, 820);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(35);
    text(endString, 1300, 170);
    pop();


    nextLevel();


    createTraveler();

    // move the traveler left and right
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 6;
    }
    // to the left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 6;
    }
}


// user 
function createTraveler() {
    push();
    stroke("white");
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();

    // constrain the y of the traveler for the ceilling
    if (traveler.y - (traveler.size / 2) < (wallCeilling.y + wallCeilling.height))
        traveler.gravitySpeed *= -1;
}

// implements gravity on the traveler (user)
function forceGravity() {
    traveler.gravitySpeed += traveler.gravity;
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y + traveler.gravitySpeed;
}

// makes the traveler move with the keyboards arrows
function keyPressed() {
    // arrow up
    if (keyCode === 38) {
        traveler.gravitySpeed = -12;
    }
    // arrow down
    if (keyCode === 40) {
        traveler.gravitySpeed = 5;
    }
}

// LEVEL 1 ---- lavaLevel
// draws the ground the traveler will land on
function drawWall(wall) {
    push();
    noStroke();
    fill(wall.fill);
    rect(wall.x, wall.y, wall.width, wall.height);
    pop();
}

function forceLand() {
    const land = (height - wallGround.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

function createLava(lava) {
    push();
    noStroke();
    fill(lava.fill);
    rect(lava.x, lava.y, lava.width, lava.height);
    pop();

    // check if the traveler touches the lava blocks
    if (
        traveler.x + traveler.size / 2 >= lava.x && // left side
        traveler.x - traveler.size / 2 <= lava.x + lava.width && // right side
        traveler.y + traveler.size / 2 >= lava.y && // top
        traveler.y - traveler.size / 2 <= lava.y + lava.y + lava.height) { // bottom
        returnOrigin();
    }
}

function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red
    traveler.x = random(traveler.x - 5, traveler.x + 5); // makes the traveler shake

    setTimeout(function () {
        traveler.x = 50; // original spot
        traveler.y = 700;
        traveler.fill = 'black' // fill turns back to black
    }, 1500); // ... 1.5s later 
}

function createBlock(block) {
    push();
    noStroke()
    fill(block.fill);
    rect(block.x, block.y, block.width, block.height);
    pop();

    if (
        overlapBlock(traveler, block) &&
        traveler.gravitySpeed > 0 && // traveler going down 
        traveler.y < block.y) {
        traveler.y = block.y - traveler.size / 2;
        traveler.gravitySpeed = 0; // stops moving up or down 
    }

    else if (
        overlapBlock(traveler, block) &&
        traveler.gravitySpeed < 0 && // traveler going up
        traveler.y > block.y + block.height) {
        traveler.y = block.y + block.height + traveler.size / 2;
        traveler.gravitySpeed = 0;
    }
}

function overlapBlock(traveler, block) {
    return (
        traveler.x - traveler.size / 2 < block.x + block.width &&
        traveler.x + traveler.size / 2 > block.x &&
        traveler.y - traveler.size / 2 < block.y + block.height &&
        traveler.y + traveler.size / 2 > block.y
    );
}

function drawDrops(drop) {
    push();
    noStroke();
    fill(drop.fill);
    ellipse(drop.x, drop.y, drop.size);
    pop();
}

function fallDrop(drop) {
    drop.y += 4;
}

function overlapDrop(traveler, drop) {
    for (let drop of drops) {
        const d = dist(traveler.x, traveler.y, drop.x, drop.y);
        if (d < traveler.size / 2 + drop.size) {
            returnOrigin();
        }
    }
}

function overlapBlockDrop(block, drop) {
    if (
        drop.x + drop.size / 2 >= block.x && // left side
        drop.x - drop.size / 2 <= block.x + block.width && // right side
        drop.y + drop.size / 2 >= block.y && // top
        drop.y - drop.size / 2 <= block.y + block.y + block.height) {
        const index = drops.indexOf(drop);
        drops.splice(index, 1);
    }
}

function drawToken(token) {
    push();
    noStroke();
    fill(token.fill);
    ellipse(token.x, token.y, token.size);
    pop();
}

function collectTokens(token) {
    for (let token of tokens) {
        const d = dist(traveler.x, traveler.y, token.x, token.y);
        if (d < traveler.size / 2 + token.size) {
            const index = tokens.indexOf(token);
            tokens.splice(index, 1);
        }
    }
}

function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0
    ) {
        window.open("../waterLevel/index.html", "_self");
    }
}
