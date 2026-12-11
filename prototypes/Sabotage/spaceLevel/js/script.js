/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * In the last level, Space, you must avoid the falling 
 * celestial bodies. Remember to collect the red tokens, 
 * otherwise you can’t access the next level. Use the arrows 
 * on your keyboard to move.
 */

"use strict";

// Background image used for the Space Level 
let spaceLevelImg; // space 

// Text to display in the different corners of the canavs
let welcomeString = "Well, there's not much higher you can go, is there?"
let gameString = "You know what to do by now. Be careful around the meteors, you might get burned.";
let tauntString = "Have you had enough already? You can barely move as it is…";

// user (Traveler) properties - white ellipse user controls with the arrows on their keyboard 
const traveler = {
    // color
    fill: ('white'),
    // position and dimension
    x: 100,
    y: 0,
    size: 100,
    // movement
    velocity: {
        x: 0, // doesn't move without user's control 
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

// SPACE LEVEL 
// platform (surface) the Traveler starts this level on, only solid thing in this level
const platform = {
    // color 
    fill: ("#3f4b67"),
    // position and dimensions
    x: 10,
    y: 500,
    width: 200,
    height: 50,
}

// purple meteors that fall down from the top of the canvas
let meteors = [];

// Five red tokens the Traveler must collect
// It is an array, but the coordinates aren't randomized  
let tokens = [
    { x: 80, y: 750, size: 30, fill: ("#f6230b") },
    { x: 400, y: 450, size: 30, fill: ("#f6230b") },
    { x: 720, y: 310, size: 30, fill: ("#f6230b") },
    { x: 1080, y: 650, size: 30, fill: ("#f6230b") },
    { x: 1300, y: 350, size: 30, fill: ("#f6230b") }
]

// time between the meteors falling down
let meteorDelay = 0.5 * 2500;

/**
 * Creates and adds a meteor to the array 
 */
function addMeteor() {
    const meteor = createMeteor();
    meteors.push(meteor);

    // set the new timeout 
    setTimeout(addMeteor, meteorDelay);
}

/**
 * Creates and returns a randomized meteor that will fall down from the top side of the canvas
 */
function createMeteor() {
    const newMeteor = {
        // position and dimension
        x: random(0, 1400),
        y: -200, // only from the top
        size: random(50, 250),
        // color
        fill: ("#480f77"),
        // movement 
        velocity: {
            x: random(-5, 5),
            y: random(1, 5),
        },
    };
    return newMeteor;
}

/**
 * Creates a horizontal canvas, loads the background image and adds the meteors according to the set Timeout
*/
async function setup() {
    // creates the canvas
    createCanvas(1400, 900);

    // loads the background image
    spaceLevelImg = await loadImage("assets/images/spaceLevel.jpeg");

    // sets the new Timeout for the meteors
    setTimeout(addMeteor, meteorDelay);
}

/**
 * Displays the background image and draws the blue platform the Traveler can walk on
 * Displays the Traveler, makes him affected by gravity and controled by the arrows on the keyboard
 * Creates the falling meteors 
 * Draws the tokens the Traveler must collect and erases them once they're touched
 * Displays the text 
 * Once the Traveler collects the tokens and reaches the exit, runs the Void Level
*/
function draw() {
    background("#010711");

    image(spaceLevelImg, 0, 0);

    // gravity
    forceGravity();
    stayOnPlatform();

    // red tokens
    for (let token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    // meteors
    for (let meteor of meteors) {
        hitTraveler(meteor);
        fallMeteor(meteor);
        drawMeteor(meteor);
    }

    // platform (solid surface)
    createPlatform();

    // text to display
    push();
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(40);
    text(welcomeString, 470, 100);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(36);
    text(gameString, width / 2, 850);
    pop();

    push();
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(30);
    text(tauntString, 440, 150);
    pop();

    // runs the Void Level
    nextLevel();

    // Traveler
    createTraveler();
    createCyanToken();
    createWhiteToken();
    createYellowToken();

    // Moves the Traveler left and right with the arrows on the keyboard
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 3;
    }
    // left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 3;
    }
}

/**
 * Creates the Traveler according to it's properties - white ellipse
 */
function createTraveler() {
    push();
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
    // arrow up
    if (keyCode === 38) {
        traveler.gravitySpeed = -7; // even lower than in the three previous levels
    }
}

/**
 * Draws the platform (solid surface) according to it's properties
 * Makes the Traveler land on the paltform and not fall through the canvas immediately
 */
function createPlatform() {
    push();
    fill(platform.fill);
    rect(platform.x, platform.y, platform.width, platform.height);
    pop();

    // checks top side of the platform
    if (
        stayOnPlatform() &&
        traveler.gravitySpeed > 0 && // traveler going down 
        traveler.y < platform.y) {
        traveler.y = platform.y - traveler.size / 2;
        traveler.gravitySpeed = 0; // Helps it not stick to the platform
    }

    // checks bottom side of the platform
    else if (
        stayOnPlatform() &&
        traveler.gravitySpeed < 0 && // traveler going up
        traveler.y > platform.y + platform.height) {
        traveler.y = platform.y + platform.height + traveler.size / 2;
        traveler.gravitySpeed = 0; // Helps it not stick to the platform
    }
}

/**
 * Checks overlap between the Traveler and the platform
 */
function stayOnPlatform() {
    return (
        traveler.x - traveler.size / 2 < platform.x + platform.width &&
        traveler.x + traveler.size / 2 > platform.x &&
        traveler.y - traveler.size / 2 < platform.y + platform.height &&
        traveler.y + traveler.size / 2 > platform.y
    );
}

/**
 * Draws the red tokens the Traveler is supposed to collect 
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
 * Draws the purple falling down meteors according to their properties
 */
function drawMeteor(meteor) {
    push();
    stroke("#ce764a");
    strokeWeight(5);
    fill(meteor.fill);
    ellipse(meteor.x, meteor.y, meteor.size);
    pop();
}

/**
 * Moves the meteors by their velocity - makes them fall down
 */
function fallMeteor(meteor) {
    meteor.x += meteor.velocity.x;
    meteor.y += meteor.velocity.y;
}

/**
 * Checks the overlap between the Traveler and the meteors
 * If he is touched, errases the meteor that touched him and runs the returnOrigin function
 */
function hitTraveler(meteor) {
    for (let meteor of meteors) {
        const d = dist(traveler.x, traveler.y, meteor.x, meteor.y);
        if (d < traveler.size / 2 + meteor.size / 2) {
            returnOrigin();
            const index = meteors.indexOf(meteor);
            meteors.splice(index, 1); // erases the meteor that touched the Traveler 
        }
    }
}

/**
 * If the Traveler is touched by any of the meteors, he turns red
 * 1.5 seconds later, he respawns in his original position and turns back to black
 */
function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red

    setTimeout(function () {
        traveler.fill = 'white' // fill turns back to black
        traveler.x = 100; // original position
        traveler.y = 400;
    }, 1500); // ... 1.5s later 
}

/**
 * Draws the cyan token the Traveler has collected in the previous Levels 
 */
function createCyanToken() {
    push();
    fill("#0bc8ed");
    ellipse(traveler.x + 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the white token the Traveler has collected in the previous Levels 
 */
function createWhiteToken() {
    push();
    fill("#ffffff");
    ellipse(traveler.x - 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the yellow token the Traveler has collected in the previous Levels 
 */
function createYellowToken() {
    push();
    fill("#f2ff02");
    ellipse(traveler.x, traveler.y + 10, 30) // always on the Traveler
    pop();
}

/**
 * Runs the Space Level once the Traveler collects all the tokens and reaches the exit (right edge of the canvas)
 */
function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0) { // tokens array is empty
        window.open("../voidLevel/index.html", "_self");
    }
}