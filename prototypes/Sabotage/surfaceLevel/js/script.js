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
let surfaceLevelImg; // burnt forest

// Text to display in the different corners of the canavs
let welcomeString = "Can you keep up now? This is the Surface."
let gameString = "Collect all the yellow tokens to unlock the exit. Hurry, the bombs are getting near.";
let tauntString = "Starting to feel the extra weight?";

// user (Traveler) properties - black ellipse user controls with the arrows on their keyboard 
const traveler = {
    // color
    fill: ('black'),
    // position and dimension
    x: 70,
    y: 700,
    size: 100,
    // movement
    velocity: {
        x: 0, // doesn't move without user's control 
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

// SURFACE LEVEL
// ground (surface) the Traveler can walk on 
const surface = {
    // color
    fill: ("#050e01"),
    // position and dimensions
    x: 0,
    y: 800,
    width: 1400,
    height: 100,
}

// green rectangles that move towards the Traveler (he cannot get through them)
let obstacles = [];

// red bombs launched from the left side of the canvas that the Traveler must avoid
let people = [];
let personString = "💣"; // text (emoji) on the people (bombs)

// Five yellow tokens the Traveler must collect
// It is an array, but the coordinates aren't randomized   
let tokens = [
    // position , dimension, color
    { x: 80, y: 450, size: 30, fill: ("#f2ff02") },
    { x: 400, y: 50, size: 30, fill: ("#f2ff02") },
    { x: 720, y: 310, size: 30, fill: ("#f2ff02") },
    { x: 1080, y: 650, size: 30, fill: ("#f2ff02") },
    { x: 1300, y: 350, size: 30, fill: ("#f2ff02") }
]

// time between the obstacles coming towards the Traveler
let obstacleDelay = 0.5 * 3000;

// time between the launched bombs (people)
let personDelay = 0.5 * 3000;

/**
 * Creates and adds an obstacle to the array 
 */
function addObstacle() {
    const obstacle = createObstacle();
    obstacles.push(obstacle);

    // set the new timeout 
    setTimeout(addObstacle, obstacleDelay);
}

/**
 * Creates and returns a randomized obstacle that will move from the right side of the canvas and towards the Traveler
 */
function createObstacle() {
    const newObstacle = {
        // position and dimensions
        x: 1500,
        y: random(0, 800),
        width: 50,
        height: random(100, 400),
        // color 
        fill: ("#31ab12"),
        // movement 
        velocity: {
            x: -5,
            y: 0, // doesn't move up or down (level would be wayy to hard)
        }
    };
    return newObstacle;
}

/**
 * Creates and adds a person (bomb) to the array 
 */
function addPerson() {
    const person = createPerson();
    people.push(person);

    // set the new timeout
    setTimeout(addPerson, personDelay);
}

/**
 * Creates and returns a randomized person (bomb) that will come from the left side of the canvas
 */
function createPerson() {
    const newPerson = {
        // position and dimension
        x: -200,
        y: random(0, 800),
        size: random(50, 150),
        // color
        fill: ("#c70808"),
        // movement
        velocity: {
            x: random(1, 5),
            y: random(-5, 5),
        }
    };
    return newPerson;
}

/**
 * Creates a horizontal canvas, loads the background image and adds the obstacles and people according to the set Timeout
*/
async function setup() {
    // creates the canvas
    createCanvas(1400, 900);

    // loads the backrgound image
    surfaceLevelImg = await loadImage("assets/images/surfaceLevel.jpeg");

    // sets the new Timeout for the obstacles and people
    setTimeout(addObstacle, obstacleDelay);
    setTimeout(addPerson, personDelay);
}

/**
 * Displays the background image and draws the surface on which the Traveler can walk
 * Displays the Traveler, makes him affected by gravity and controled by the arrows on the keyboard
 * Creates the obstacles that come towards the Traveler
 * Creates the people (bombs) that chase the Traveler (come from the left side of the canvas) and which he must avoid
 * Draws the tokens the Traveler must collect and erases them once they're touched
 * Displays the text 
 * Once the Traveler collects the tokens and reaches the exit, runs the Space Level
*/
function draw() {
    background("#8494ab");

    image(surfaceLevelImg, 0, 0);

    // gravity
    forceGravity();
    forceLand()

    // obstacles
    for (let obstacle of obstacles) {
        if (
            // doesn't allow the Traveler to move through the obstacles
            overlapObstacle(traveler, obstacle)) {
            traveler.x = obstacle.x - traveler.size / 2;
        }
        moveObstacle(obstacle);
        drawObstacle(obstacle);
    }

    // ground (surface)
    createSurface();

    // people (bombs)
    for (let person of people) {
        attackTraveler(person);
        movePerson(person);
        drawPerson(person);
    }

    // yellow tokens
    for (const token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    // runs the Space Level
    nextLevel();

    // Traveler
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

    // text setting for the personString
    textSize(45); // bomb emojis

    // Moves the Traveler left and right with the arrows on the keyboard
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 3;
    }
    // left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 3;
    }
}

/**
 * Creates the Traveler according to it's properties - black ellipse
 */
function createTraveler() {
    push();
    stroke("white");
    strokeWeight(5);
    fill(traveler.fill);
    ellipse(traveler.x, traveler.y, traveler.size);
    pop();
}

/**
 * Implements gravity on the Traveler
 */
function forceGravity() {
    traveler.gravitySpeed += traveler.gravity;
    traveler.x += traveler.velocity.x;
    traveler.y += traveler.velocity.y + traveler.gravitySpeed;
}

/**
 * Makes the Traveler jump/fly when "arrow up" is pressed on the keyboard
 */
function keyPressed() {
    if (keyCode === 38) {
        traveler.gravitySpeed = -8; // even lower than in the two previous levels
    }
}

/**
 * Makes the Traveler land on the surface and not fall through the canvas
 */
function forceLand() {
    const land = (height - surface.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

/**
 * Draws the surface (ground the Traveler walks on) according to it's properties
 */
function createSurface() {
    push();
    noStroke();
    fill(surface.fill);
    rect(surface.x, surface.y, surface.width, surface.height);
    pop();
}

/**
 * Draws the green obstacles that come towards the Traveler
 */
function drawObstacle(obstacle) {
    push();
    noStroke();
    fill(obstacle.fill);
    rect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    pop();
}

/**
 * Moves the obstacles by their velocity 
 */
function moveObstacle(obstacle) {
    obstacle.x += obstacle.velocity.x;
}

/**
 * Checks if the Traveler touches any of the obstacles to make him not able to get through them
 */
function overlapObstacle(traveler, obstacle) {
    return (
        traveler.x + traveler.size / 2 > obstacle.x && // left side 
        traveler.x - traveler.size / 2 < obstacle.x + obstacle.width && // right side
        traveler.y + traveler.size / 2 > obstacle.y && // top 
        traveler.y - traveler.size / 2 < obstacle.y + obstacle.height// bottom 
    );
}

/**
 * Draws the red people with the bomb emoji that are launched from the left side of the canvas
 */
function drawPerson(person) {
    push();
    noStroke();
    fill(person.fill);
    ellipse(person.x, person.y, person.size);
    text(personString, person.x - 15, person.y + 15); // adds the bomb emoji
    pop();
}

/**
 * Moves the people (bombs) by their velocity 
 */
function movePerson(person) {
    person.x += person.velocity.x;
    person.y += person.velocity.y;
}

/**
 * Checks the overlap between the Traveler and the people
 * If he is attacked (touched), errases the person that attacked him and runs the returnOrigin function
 */
function attackTraveler(person) {
    // checks if there is an overlap between the Traveler and the people 
    for (let person of people) {
        const d = dist(traveler.x, traveler.y, person.x, person.y);
        if (d < traveler.size / 2 + person.size / 2) {
            // runs the return Origin function
            returnOrigin();
            // errases the person that attacked the Traveler
            const index = people.indexOf(person);
            people.splice(index, 1);
        }
    }
}

/**
 * If the Traveler is touched by any of the peeople, he turns red
 * 2 seconds later, the whole level restarts
 */
function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red

    setTimeout(function () {
        // restarts the whole Level (position and color of the Traveler and all the tokens)
        window.open("../surfaceLevel/index.html", "_self");
    }, 2000); // ... 2s later 
}

/**
 * Draws the yellow tokens the Traveler is supposed to collect 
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
 * Draws the cyan token the Traveler has collected in the previous Levels 
 */
function createCyanToken() {
    push();
    noStroke();
    fill("#0bc8ed");
    ellipse(traveler.x + 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the white token the Traveler has collected in the previous Levels 
 */
function createWhiteToken() {
    push();
    noStroke();
    fill("#ffffff");
    ellipse(traveler.x - 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Runs the Space Level once the Traveler collects all the tokens and reaches the exit (right edge of the canvas)
 */
function nextLevel() {
    if (traveler.x > width && // doesn't have to get all the way through the right side of the canavs (the level becomes too complicated because of the obstacles)
        tokens.length == 0) { // tokens array is empty
        window.open("../spaceLevel/index.html", "_self");
    }
}