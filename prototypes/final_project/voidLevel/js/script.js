/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * You’ve ended up in the Void. Read carefully.
 * Small animation of the Traveler.
 */

"use strict";

// user (Traveler) properties - black ellipse 
const traveler = {
    // color
    fill: ('black'),
    // position and dimension
    x: 500,
    y: 450,
    size: 300,
    // movement
    velocity: {
        x: 2, // moves from the left side of the canvas towards the right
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
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#ffffff");
    // nextLevel();

    // Traveler
    // moveTraveler();
    createTraveler();

    // Tokens the Traveler carries
    createCyanToken();
    createWhiteToken();
    createYellowToken();
    createRedToken();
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

// function nextLevel() {
//     if (traveler.x - traveler.size > width) {
//         window.open("../endLevel/index.html", "_self");
//     }
// }

