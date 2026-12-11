/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * You crash back to the Underground Level.
 * Small animation of the Traveler.
 */

"use strict";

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
 * Creates a horizontal canvas
*/
async function setup() {
    createCanvas(1400, 900);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#010711");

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