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
    x: -200,
    y: 450,
    size: 300,
    // movement
    velocity: {
        x: 3, // moves from the left side of the canvas towards the right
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

    moveTraveler();


    // for all states
    createTraveler();
}

// for all levels
// user 
function createTraveler() {
    push();
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();

    // // constrain the y of the traveler for the ceilling
    // if (traveler.y - (traveler.size / 2) < (wallCeilling.y + wallCeilling.height))
    //     traveler.gravitySpeed *= -1;
}

function moveTraveler() {
    traveler.x += traveler.velocity.x;
}

// function nextLevel() {
//     if (traveler.x - traveler.size > width) {
//         window.open("../endLevel/index.html", "_self");
//     }
// }

