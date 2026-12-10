/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * In the third level, Surface, you must avoid the bombs
 * launched at you while getting past the obstacles in 
 * your way. Remember to collect the yellow tokens, 
 * otherwise you can’t access the next level. Use the 
 * arrows on your keyboard to move.
 */

"use strict";

// Background image used for the surfaceLevel 
let surfaceLevelImg; // burnt down forest

// Text to display in the different corners of the canavs
let welcomeString = "Can you keep up now? This is the Surface."
let gameString = "Collect all the yellow tokens to unlock the exit. Hurry, the bombs are getting near.";
let tauntString = "Starting to feel the extra weight?";

const traveler = {
    fill: ('black'),
    // position
    x: 70,
    y: 700,
    size: 100,
    // movement - does not move at first
    velocity: {
        x: 0,
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

const surface = {
    fill: ("#050e01"),
    x: 0,
    y: 800,
    width: 1400,
    height: 100,
}

let obstacles = [];
let people = [];
let personString = "💣";

// Five white tokens the Traveler must collect
// It is an array, but the coordinates aren't randomized   
let tokens = [
    // position , dimesion, color
    { x: 80, y: 450, size: 30, fill: ("#f2ff02") },
    { x: 400, y: 50, size: 30, fill: ("#f2ff02") },
    { x: 720, y: 310, size: 30, fill: ("#f2ff02") },
    { x: 1080, y: 650, size: 30, fill: ("#f2ff02") },
    { x: 1300, y: 350, size: 30, fill: ("#f2ff02") }
]

// time between the obsacles 
let obstacleDelay = 0.5 * 1500;
let personDelay = 0.5 * 2000;

function addObstacle() {
    const obstacle = createObstacle();
    obstacles.push(obstacle);

    //set the new timeout 
    setTimeout(addObstacle, obstacleDelay);
}

function createObstacle() {
    const newObstacle = {
        x: 1500,
        y: random(0, 800),
        width: 50,
        height: random(100, 400),
        fill: ("#31ab12"),
        velocity: {
            x: -5,
            y: 0,
        }
    };
    return newObstacle;
}

function addPerson() {
    const person = createPerson();
    people.push(person);

    setTimeout(addPerson, personDelay);
}

function createPerson() {
    const newPerson = {
        x: -200,
        y: random(0, 800),
        size: random(50, 150),
        fill: ("#c70808"),
        velocity: {
            x: random(1, 5),
            y: random(-5, 5),
        }
    };
    return newPerson;
}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1400, 900);

    // loads the backrgound image
    surfaceLevelImg = await loadImage("assets/images/surfaceLevel.jpeg");

    setTimeout(addObstacle, obstacleDelay);
    setTimeout(addPerson, personDelay);

    // text settings 
    textSize(50);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#8494ab");

    image(surfaceLevelImg, 0, 0);
    forceGravity();

    forceLand()

    for (let obstacle of obstacles) {
        if (
            overlapObstacle(traveler, obstacle)) {
            traveler.x = obstacle.x - traveler.size / 2;
        }

        moveObstacle(obstacle);
        drawObstacle(obstacle);
    }

    for (let person of people) {
        attackTraveler(person);
        movePerson(person);
        drawPerson(person);
    }

    // white tokens
    for (const token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    createSurface();

    nextLevel();

    // for all states
    createTraveler();
    createCyanToken();
    createWhiteToken();

    // text to display
    push();
    fill("#420404");
    textAlign(CENTER, CENTER);
    textSize(40);
    text(welcomeString, width / 2, 100);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(35);
    text(gameString, width / 2, 850);
    pop();

    push();
    fill("#420404");
    textAlign(CENTER, CENTER);
    textSize(37);
    text(tauntString, width / 2, 140);
    pop();

    // move the traveler left and right
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 3;
    }
    // to the left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 3;
    }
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

    // // constrain the y of the traveler for the ceilling
    // if (traveler.y - (traveler.size / 2) < (wallCeilling.y + wallCeilling.height))
    //     traveler.gravitySpeed *= -1;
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
        traveler.gravitySpeed = -8;
    }
}

// LEVEL 2 - waterLevel 
function createSurface() {
    push();
    noStroke();
    fill(surface.fill);
    rect(surface.x, surface.y, surface.width, surface.height);
    pop();
}

function forceLand() {
    const land = (height - surface.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

function drawObstacle(obstacle) {
    push();
    noStroke();
    fill(obstacle.fill);
    rect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    pop();
}

function moveObstacle(obstacle) {
    obstacle.x += obstacle.velocity.x;
}

function overlapObstacle(traveler, obstacle) {
    return (
        traveler.x + traveler.size / 2 > obstacle.x && // left side 
        traveler.x - traveler.size / 2 < obstacle.x + obstacle.width && // right side
        traveler.y + traveler.size / 2 > obstacle.y && // top 
        traveler.y - traveler.size / 2 < obstacle.y + obstacle.height// bottom 
    );
}

function drawPerson(person) {
    push();
    noStroke();
    fill(person.fill);
    ellipse(person.x, person.y, person.size);
    text(personString, person.x - 15, person.y + 15);
    pop();
}

function movePerson(person) {
    person.x += person.velocity.x;
    person.y += person.velocity.y;
}

function attackTraveler(person) {
    for (let person of people) {
        const d = dist(traveler.x, traveler.y, person.x, person.y);
        if (d < traveler.size / 2 + person.size) {
            returnOrigin();
        }
    }
}

function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red
    traveler.size += 0.5;

    setTimeout(function () {
        traveler.fill = 'black' // fill turns back to black
        window.open("../surfaceLevel/index.html", "_self");
    }, 2000); // ... 1.5s later 
}

/**
 * Draws the white tokens the Traveler is supposed to collect 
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
 * Draws the cyan token the Traveler has collected in the previous Level 
 */
function createCyanToken() {
    push();
    noStroke();
    fill("#0bc8ed");
    ellipse(traveler.x + 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the cyan token the Traveler has collected in the previous Level 
 */
function createWhiteToken() {
    push();
    noStroke();
    fill("#ffffff");
    ellipse(traveler.x - 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}


function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0) { // tokens array is empty
        window.open("../spaceLevel/index.html", "_self");
    }
}