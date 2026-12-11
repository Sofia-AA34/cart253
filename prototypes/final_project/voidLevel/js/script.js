/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * You’ve ended up in the Void. Read carefully.
 * Small animation of the Traveler.
 */

"use strict";

// Text to display on the canvas
let firstString = "What did you expect was going to happen?";
let secondString = "You stole things that never belonged to you, even if they helped you survive.";
let thirdString = "You destroyed the balance in the world.";
let fourthString = "You might not remember, but it’s not your first time here… ";
let fifthString = "You caused the obstacles from which you ran…";
let sixthString = "Your greed is the cause of your own demise.";

// user (Traveler) properties - black ellipse 
const traveler = {
    // color
    fill: ('black'),
    // position and dimension
    x: -200,
    y: 700,
    size: 300,
    // movement
    velocity: {
        x: 1.5, // moves from the left side of the canvas towards the right
        y: 0, // doesn't move up or down
    },
}

/**
 * Creates the horizontal canvas
*/
function setup() {
    createCanvas(1400, 900);
}

/**
 * Creates a white background and displays the Traveler that moves from the left to the right side of the canvas
 * Draws the four categories of tokens the Traveler carries
 * Displays the text
 * Runs the End Level once the Traveler reaches the right edge of the canvas
*/
function draw() {
    background("#ffffff");

    // Runs the end Level
    nextLevel();

    // Traveler
    moveTraveler();
    createTraveler();

    // Tokens the Traveler carries
    createCyanToken();
    createRedToken();
    createWhiteToken();
    createYellowToken();

    // text to display
    push();
    fill("#000000");
    textAlign(CENTER, CENTER);
    textSize(40);
    text(firstString, width / 2, 20);
    text(secondString, width / 2, 100);
    text(thirdString, width / 2, 180);
    text(fourthString, width / 2, 260);
    text(fifthString, width / 2, 340);
    text(sixthString, width / 2, 420);
    pop();
}

/**
 * Creates the Traveler according to it's properties - black ellipse
 */
function createTraveler() {
    push();
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();
}

/**
 * Moves the Traveler by it's velocity
 */
function moveTraveler() {
    traveler.x += traveler.velocity.x;
}

/**
 * Draws the cyan tokens the Traveler has collected in the Underground Level
 */
function createCyanToken() {
    push();
    fill("#0bc8ed");
    ellipse(traveler.x + 130, traveler.y - 70, 70);
    ellipse(traveler.x + 100, traveler.y - 50, 70);
    ellipse(traveler.x + 100, traveler.y - 100, 70);
    ellipse(traveler.x + 50, traveler.y - 60, 70);
    ellipse(traveler.x + 60, traveler.y - 10, 70); // always on the Traveler
    pop();
}

/**
 * Draws the white tokens the Traveler has collected in the Underwater Level
 */
function createWhiteToken() {
    push();
    fill("#ffffff");
    ellipse(traveler.x - 130, traveler.y - 70, 70);
    ellipse(traveler.x - 100, traveler.y - 50, 70);
    ellipse(traveler.x - 100, traveler.y - 100, 70);
    ellipse(traveler.x - 50, traveler.y - 60, 70);
    ellipse(traveler.x - 60, traveler.y - 10, 70); // always on the Traveler
    pop();
}

/**
 * Draws the yellow tokens the Traveler has collected in the Surface Level
 */
function createYellowToken() {
    push();
    fill("#f2ff02");
    ellipse(traveler.x + 130, traveler.y + 70, 70);
    ellipse(traveler.x + 100, traveler.y + 50, 70);
    ellipse(traveler.x + 100, traveler.y + 100, 70);
    ellipse(traveler.x + 50, traveler.y + 60, 70);
    ellipse(traveler.x + 60, traveler.y + 10, 70); // always on the Traveler
    pop();
}

/**
 * Draws the red tokens the Traveler has collected in the Space Level
 */
function createRedToken() {
    push();
    fill("#f6230b");
    ellipse(traveler.x - 130, traveler.y + 70, 70);
    ellipse(traveler.x - 100, traveler.y + 50, 70);
    ellipse(traveler.x - 100, traveler.y + 100, 70);
    ellipse(traveler.x - 50, traveler.y + 60, 70);
    ellipse(traveler.x - 60, traveler.y + 10, 70); // always on the Traveler
    pop();
}

/**
 * Runs the End Level once the Traveler reaches the right edge of the canvas
 */
function nextLevel() {
    if (traveler.x - traveler.size > width) {
        window.open("../endLevel/index.html", "_self");
    }
}

