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
    x: 50,
    y: 700,
    size: 100,
    // movement - does not move at first
    velocity: {
        x: 0,
        y: 0,
    },
    gravity: 0.5,
    gravitySpeed: 0,
}

// WATER LEVEL
const sand = {
    fill: ("#cab993"),
    x: 0,
    y: 800,
    width: 1400,
    height: 100,
}

let fishes = [];

// creates and returns a randomized fish that will come from ...? random rectangle space?
function createFish() {
    const newFish = {
        x: random(0, 200),
        y: random(0, 200),
        size: random(50, 100),
        fill: {
            r: random(0, 255),
            g: random(0, 255),
            b: random(0, 255),
        },
    };
    return newFish;
}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(1400, 900);

    // turn off the draw loop
    noLoop();
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#8bace9");
    forceGravity();
    createSand();

    for (let i = 0; i < 25; i++) {
        fishes.push(createFish());
    }

    for (let fish of fishes) {
        drawFish(fish);

    }
}

// for all states
createTraveler();

// move the traveler left and right
// right
if (keyIsDown(RIGHT_ARROW)) {
    traveler.x += 3;
}
// to the left
if (keyIsDown(LEFT_ARROW)) {
    traveler.x -= 3;
}

// for all levels
// user 
function createTraveler() {
    push();
    stroke("white");
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();

    // constrain the y of the traveler for the ceilling
    if (traveler.y - (traveler.size / 2) < (wallCeilling.y + wallCeilling.height))
        traveler.gravitySpeed *= -1;
}

// implements gravity on the traveler (user)
function forceGravity() {
    traveler.gravitySpeed += traveler.gravity;
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y + traveler.gravitySpeed;
}

// makes the traveler move with the keyboards arrows
function keyPressed() {
    // arrow up
    if (keyCode === 38) {
        traveler.gravitySpeed = -10;
    }
    // arrow down
    if (keyCode === 40) {
        traveler.gravitySpeed = 5;
    }
}

// resume the draw loop when the user clicks
function mouseClicked() {
    loop();
}

// LEVEL 2 - waterLevel 
function createSand() {
    push();
    noStroke();
    fill(sand.fill);
    rect(sand.x, sand.y, sand.width, sand.height);
    pop();

    const surface = (height - sand.height)
    if (traveler.y + traveler.size / 2 >= surface) {
        traveler.y = surface - traveler.size / 2;
    }
}

function drawFish(fish) {
    push();
    noStroke();
    fill(fish.fill.r, fish.fill.g, fish.fill.b);
    ellispe(fish.x, fish.y, fish.size);
    pop();
}