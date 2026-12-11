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

// user (Traveler) properties - white ellipse 
const traveler = {
    // color
    fill: ('white'),
    // position and dimension
    x: 1500,
    y: 0,
    size: 100,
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
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#010711");

    image(endLevelImg, 0, 0);

    fallTraveler();
    createTraveler();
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