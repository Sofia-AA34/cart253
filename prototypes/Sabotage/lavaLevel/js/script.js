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
 * can’t access the next level. Use the arrows on your keyboard to move.
 */

"use strict";

// Background image used for the lavaLevel 
let lavaLevelImg; // underground and lava

// Text to display in the different corners of the canavs
let welcomeString = "Welcome to the Underground!"
let gameString = "Collect all the cyan tokens to unlock the exit. Beware of the lava!";
let endString = "EXIT -->";

// user (Traveler) properties - black ellipse user controls with the arrows on their keyboard 
const traveler = {
    // color 
    fill: ('black'),
    // position and dimension
    x: 80,
    y: 700,
    size: 100,
    // movement 
    velocity: {
        x: 0, // doesn't move without user's control 
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

// LAVA LEVEL
// ground the Traveler walks on  
const wallGround = {
    // color 
    fill: ("#0f0902"), // dark brown
    // position and dimensions 
    x: 0,
    y: 700,
    width: 1400,
    height: 200,
}

// top part of the canvas (just for aesthetic reasons)
const wallCeilling = {
    // color 
    fill: ("#000000"), // black 
    // position and dimensions 
    x: 0,
    y: 0,
    width: 1400,
    height: 50,
}

// The four orange lava pits in the ground the Traveler must avoid  
const lava1 = {
    // color
    fill: ("#f13a08"), // orange 
    // position and dimensions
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

// The six yellow platforms the Traveler can walk on 
const block1 = {
    // color 
    fill: ("#fff704"), // yellow 
    // position and dimensions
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

// Five cyan tokens the Traveler must collect
// It is an array, but the coordinates aren't randomized   
let tokens = [
    // position , dimesion, color
    { x: 80, y: 250, size: 30, fill: ("#0bc8ed") },
    { x: 400, y: 450, size: 30, fill: ("#0bc8ed") },
    { x: 720, y: 310, size: 30, fill: ("#0bc8ed") },
    { x: 1080, y: 650, size: 30, fill: ("#0bc8ed") },
    { x: 1300, y: 350, size: 30, fill: ("#0bc8ed") }
]

// orange drops (ellipses) that fall from the top, which the Traveler must avoid
let drops = [];

// time between the falling drops
let dropDelay = 0.5 * 1000; // not too many, not too fast

/**
 * Creates and returns a randomized lava drop that will fall from the ceilling (top part of the canvas)
 */
function createRain() {
    const newDrop = {
        // position and dimension
        x: random(0, width),
        y: -50, // only from the very top of the canavs
        size: random(10, 30),
        fill: ("#ed240a"), // orange-red
    };
    return newDrop;
}

/**
 * Creates and adds a lava drop to the array 
 */
function addDrop() {
    // creates and adds a lava drop
    const drop = createRain();
    drops.push(drop);

    // set the new timeout 
    setTimeout(addDrop, dropDelay);
}

/**
 * Creates a horizontal canvas, loads the background image and adds the lava drops according to the set Timeout
*/
async function setup() {
    // creates the canvas 
    createCanvas(1400, 900);

    // loads the backrgound image
    lavaLevelImg = await loadImage("assets/images/lava_Level.jpeg");

    // set the new timeout 
    setTimeout(addDrop, dropDelay);
}

/**
 * Displays the image and draws the ceiling and ground
 * Displays the Traveler, makes him affected by gravity and controled by the arrows on the keyboard
 * Draws the four lava pits (which the Traveler can't touch) and the six platforms (on which the Traveler can walk)
 * Draws the falling drops of lava (which the Traveler must avoid)
 * Draws the tokens the Traveler must collect and erases them once they're touched 
 * Displays the text 
 * Once the Traveler collects the tokens and reaches the exit, runs the Underwater Level
*/
function draw() {
    background("#937d6e");

    image(lavaLevelImg, 0, 0);

    // gravity 
    forceGravity();
    forceLand();

    // ground and ceiling
    drawWall(wallGround);
    drawWall(wallCeilling);

    // lava pits 
    createLava(lava1);
    createLava(lava2);
    createLava(lava3);
    createLava(lava4);

    // platforms
    createBlock(block1);
    createBlock(block2);
    createBlock(block3);
    createBlock(block4);
    createBlock(block5);
    createBlock(block6);

    // lava drops 
    for (let drop of drops) {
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

    // tokens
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

    // runs the Underwater Level 
    nextLevel();

    // Traveler
    createTraveler();

    // Moves the Traveler left and right with the arrows on the keyboard
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 6;
    }
    // left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 6;
    }
}

/**
 * Creates the Traveler according to it's properties - black ellipse
 */
function createTraveler() {
    push();
    stroke("white");
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();
}

/**
 * Implements gravity on the Traveler
 */
function forceGravity() {
    traveler.gravitySpeed += traveler.gravity;
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y + traveler.gravitySpeed;
}

/**
 * Makes the Traveler jump/fly when "arrow up" is pressed on the keyboard
 */
function keyPressed() {
    if (keyCode === 38) {
        traveler.gravitySpeed = -12;
    }
}

/**
 * Draws the ground (bottom "wall") and the ceiling (top "wall") according to their properties
 */
function drawWall(wall) {
    push();
    noStroke();
    fill(wall.fill);
    rect(wall.x, wall.y, wall.width, wall.height);
    pop();
}

/**
 * Makes the Traveler land on the ground and not fall through the canvas
 */
function forceLand() {
    const land = (height - wallGround.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

/**
 * Creates the four lava pits and checks if the Traveler touches any of them 
 */
function createLava(lava) {
    push();
    noStroke();
    fill(lava.fill);
    rect(lava.x, lava.y, lava.width, lava.height);
    pop();

    // If the Traveler touches any of the lava pits, runs the returnOrigin function
    if (
        traveler.x + traveler.size / 2 >= lava.x && // left side
        traveler.x - traveler.size / 2 <= lava.x + lava.width && // right side
        traveler.y + traveler.size / 2 >= lava.y && // top
        traveler.y - traveler.size / 2 <= lava.y + lava.y + lava.height) { // bottom
        returnOrigin();
    }
}

/**
 * If the Traveler touches the lava pits or the lava drops, he turns red and shakes
 * 1.5 seconds later, he returns to his original position, and turns back to black
 */
function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red
    traveler.x = random(traveler.x - 5, traveler.x + 5); // makes the traveler shake

    setTimeout(function () {
        traveler.x = 70; // original position on the canvas 
        traveler.y = 700;
        traveler.fill = 'black' // fill turns back to black
    }, 1500); // ... 1.5s later 
}

/**
 * Creates the six yellow platforms and doesn't let the Traveler move through them 
 */
function createBlock(block) {
    push();
    noStroke()
    fill(block.fill);
    rect(block.x, block.y, block.width, block.height);
    pop();

    // checks top side of the platforms 
    if (
        overlapBlock(traveler, block) &&
        traveler.gravitySpeed > 0 && // Traveler going down 
        traveler.y < block.y) {
        traveler.y = block.y - traveler.size / 2;
        traveler.gravitySpeed = 0; // Helps it not stick to the platforms
    }

    // checks the bottom side of the platforms 
    else if (
        overlapBlock(traveler, block) &&
        traveler.gravitySpeed < 0 && // Traveler going up
        traveler.y > block.y + block.height) {
        traveler.y = block.y + block.height + traveler.size / 2;
        traveler.gravitySpeed = 0; // Helps it not stick to the platforms
    }
}

/**
 * Checks if the Traveler touches the yellow platforms (blocks)
 */
function overlapBlock(traveler, block) {
    return (
        traveler.x - traveler.size / 2 < block.x + block.width && // right
        traveler.x + traveler.size / 2 > block.x && // left
        traveler.y - traveler.size / 2 < block.y + block.height && // bottom
        traveler.y + traveler.size / 2 > block.y // bottom
    );
}

/**
 * Draws the orange lava drops 
 */
function drawDrops(drop) {
    push();
    noStroke();
    fill(drop.fill);
    ellipse(drop.x, drop.y, drop.size);
    pop();
}

// Makes the lava drops fall down
function fallDrop(drop) {
    drop.y += 4;
}

/**
 * If the Traveler touches any of the lava drops, runs the returnOrigin function 
 */
function overlapDrop(traveler, drop) {
    for (let drop of drops) {
        const d = dist(traveler.x, traveler.y, drop.x, drop.y);
        if (d < traveler.size / 2 + drop.size) {
            returnOrigin();
        }
    }
}

/**
 * Checks if the lava drops touch any of the yellow platforms (blocks)
 * If so doesn't let the drops get through and errases them
 */
function overlapBlockDrop(block, drop) {
    if (
        // checks if there is an overlap betwween the drops and the platforms 
        drop.x + drop.size / 2 >= block.x && // left side
        drop.x - drop.size / 2 <= block.x + block.width && // right side
        drop.y + drop.size / 2 >= block.y && // top
        drop.y - drop.size / 2 <= block.y + block.y + block.height) {
        const index = drops.indexOf(drop);
        drops.splice(index, 1); // erases the touched drop
    }
}

/**
 * Draws the cyan tokens the Traveler is supposed to collect 
 */
function drawToken(token) {
    push();
    noStroke();
    fill(token.fill);
    ellipse(token.x, token.y, token.size);
    pop();
}

/**
 * Checks if the Traveler touches the tokens
 * If so, removes the touched token
 */
function collectTokens(token) {
    for (let token of tokens) {
        const d = dist(traveler.x, traveler.y, token.x, token.y);
        if (d < traveler.size / 2 + token.size) {
            const index = tokens.indexOf(token);
            tokens.splice(index, 1); // erases the touched token 
        }
    }
}

/**
 * Runs the Water Level (Underwater) once the Traveler collects all the tokens and reaches the exit (right edge of the canvas)
 */
function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0 // tokens array is empty
    ) {
        window.open("../waterLevel/index.html", "_self");
    }
}
