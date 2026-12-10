/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

const traveler = {
    fill: ('white'),
    // position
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
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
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

function fallTraveler() {
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y;
}