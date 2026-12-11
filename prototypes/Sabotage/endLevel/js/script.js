/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * You crash back to the Underground Level.
 * Small animation of the Traveler.
 */

"use strict";

// Background image used for the End Level 
let endLevelImg; // explosion

// Text to display on the canvas
let firstString = "The tokens were too heavy to carry.";
let secondString = "Does it all start making sense now?";

// user (Traveler) properties - white ellipse 
const traveler = {
    // color
    fill: ('white'),
    // position and dimension
    x: 1500,
    y: 0,
    size: 200,
    // movement
    velocity: {
        x: -5,
        y: 3,
    },
}

/**
 * Creates a horizontal canvas and loads the background image
*/
async function setup() {
    createCanvas(1400, 900);

    // loads the background image
    endLevelImg = await loadImage("assets/images/endLevel.jpeg");
}

/**
 * Displays the background image and the Traveler falling down 
 * Displays the text
 * Runs the Underground (lava) Level once the Traveler reaches the left bottom edge of the canvas
*/
function draw() {
    background("#010711");

    // Runs the end Level
    nextLevel();

    image(endLevelImg, 0, 0);

    // Traveler
    fallTraveler();
    createTraveler();

    // text to display
    push();
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(50);
    text(firstString, width / 2, 50);
    text(secondString, width / 2, 150);
    pop();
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
 * Moves the Traveler by it's velocity (makes him fall down from the top right edge to the bottom left edge of the canvas)
 */
function fallTraveler() {
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y;
}

/**
 * Runs the Underground (lava) Level once the Traveler reaches the bottom left edge of the canvas
 */
function nextLevel() {
    if (traveler.x + traveler.size < 0) {
        window.open("../lavaLevel/index.html", "_self");
    }
}