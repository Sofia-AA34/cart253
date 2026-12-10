/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

const traveler = {
    fill: ('black'),
    // position
    x: -200,
    y: 450,
    size: 300,
    // movement
    velocity: {
        x: 3,
        y: 0,
    },
}


/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(1400, 900);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#ffffff");
    nextLevel();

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

function nextLevel() {
    if (traveler.x - traveler.size > width) {
        window.open("../endLevel/index.html", "_self");
    }
}

