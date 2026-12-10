/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * In the second level, Underwater, you must escape the angry 
 * shoal of fish. Remember to collect white cyan tokens, 
 * otherwise you can’t access the next level. Use the arrows
 * on your keyboard to move.
 */

"use strict";

// Background image used for the waterLevel 
let waterLevelImg; // underwater

// Text to display in the different corners of the canavs
let welcomeString = "You survived! You are now in the Underwater. "
let gameString = "Collect all the white tokens to unlock the exit. Careful, the fish bite. You can collect the red hearts ❤️ to heal.";
let tauntString = "Is it getting harder to move yet?";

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

// WATER LEVEL
const sand = {
    fill: ("#021e19"),
    x: 0,
    y: 800,
    width: 1400,
    height: 100,
}

// shelter for the traveler 
const shelter1 = { // left side
    fill: ("#ffffff"),
    x: 0,
    y: 650,
    width: 10,
    height: 150,
}

const shelter2 = { // right side
    fill: ("#ffffff"),
    x: 130,
    y: 650,
    width: 10,
    height: 150,
}

const shelter3 = { // top side
    fill: ("#ffffff"),
    x: 0,
    y: 650,
    width: 130,
    height: 10,
}

let fishes = [];
let nutriments = [];

let nutrimentString = "❤️";

// Five white tokens the Traveler must collect
// It is an array, but the coordinates aren't randomized   
let tokens = [
    // position , dimesion, color
    { x: 80, y: 450, size: 30, fill: ("#ffffff") },
    { x: 400, y: 50, size: 30, fill: ("#ffffff") },
    { x: 720, y: 310, size: 30, fill: ("#ffffff") },
    { x: 1080, y: 650, size: 30, fill: ("#ffffff") },
    { x: 1300, y: 350, size: 30, fill: ("#ffffff") }
]

// creates and returns a randomized fish that will come from ...? random rectangle space?
function createFish() {
    const newFish = {
        x: random(500, 1200),
        y: random(400, 600),
        size: random(50, 100),
        fill: {
            r: random(0, 255),
            g: random(0, 255),
            b: random(0, 255),
        },
        velocity: {
            x: random(-5, 5),
            y: random(-3, 3),
        },
        acceleration: {
            x: random(-0.01, 0.02),
            y: random(-0.01, 0.02),
        }
    };
    return newFish;
}

function createNutriment() {
    const newNutriment = {
        x: random(50, 1350),
        y: random(50, 800),
        size: 30,
        fill: ("#ffffff"),
    };
    return newNutriment;
}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1400, 900);

    // loads the backrgound image
    waterLevelImg = await loadImage("assets/images/water_level.jpeg");

    for (let i = 0; i < 15; i++) {
        fishes.push(createFish());
    }

    for (let i = 0; i < 3; i++) {
        nutriments.push(createNutriment());
    }

    // text settings 
    textSize(45);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#8bace9");

    image(waterLevelImg, 0, 0);
    forceGravity();

    forceLand()

    createSand();

    shelter(shelter1);
    shelter(shelter2);
    shelter(shelter3);

    for (let fish of fishes) {
        bounceShelter(fish, shelter1);
        bounceShelter(fish, shelter2);
        bounceShelter(fish, shelter3);
        biteFish(fish);
        wrapFish(fish);
        swimFish(fish);
        drawFish(fish);
    }

    for (let nutriment of nutriments) {
        eatNutriment(nutriment);
        drawNutriment(nutriment);
    }

    // tokens
    for (const token of tokens) {
        collectTokens(token);
        drawToken(token);
    }


    // for all states
    createTraveler();
    createCyanToken();

    // text to display
    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(32);
    text(welcomeString, width / 2, 100);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(28);
    text(gameString, width / 2, 840);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(32);
    text(tauntString, width / 2, 140);
    pop();


    nextLevel();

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

function forceLand() {
    const land = (height - sand.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

// makes the traveler move with the keyboards arrows
function keyPressed() {
    // arrow up
    if (keyCode === 38) {
        traveler.gravitySpeed = -10;
        // makes the traveler jump lower, aleardy carrying the tokens
    }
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
    ellipse(fish.x, fish.y, fish.size);
    pop();
}

function swimFish(fish) {
    // moves the fish by its velocity 
    fish.x += fish.velocity.x;
    fish.y += fish.velocity.y;

    // adds an acceleration the fish velocity 
    fish.velocity.x += fish.acceleration.x;
    fish.velocity.y += fish.acceleration.y;

    // constrains the fish velocity - doesnt go too fast
    fish.velocity.x = constrain(fish.velocity.x, -5, 5);
    fish.velocity.y = constrain(fish.velocity.y, -3, 3);

    // bounce bottom and top
    if (fish.y - (fish.size / 2) < 0 || fish.y + (fish.size / 2) > sand.y) {
        fish.velocity.y *= -1;
    }
}

function wrapFish(fish) {
    // right or left
    if ((fish.x + (fish.size / 2)) < 0 || fish.x - (fish.size / 2) > width) {
        fish.x = width - fish.x;
    }
}

// if the fish takes a bite of the traveler, touches it
function biteFish(fish) {
    for (let fish of fishes) {
        const d = dist(traveler.x, traveler.y, fish.x, fish.y);
        if (d < traveler.size / 2 + fish.size) {
            // traveler shrinks in size 
            traveler.size -= 0.05;
        }

        // constrains the traveler size so that when its too small, it doesn't grow but dies and reappears at the original position
        if (traveler.size < 5) {
            returnOrigin();
        }
    }
}

function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red

    setTimeout(function () {
        traveler.x = 70; // original spot
        traveler.y = 700;
        traveler.fill = 'black' // fill turns back to black
        traveler.size = 100; // goes back to original size 
    }, 1500); // ... 1.5s later 
}

function shelter(shelter) {
    push();
    noStroke();
    fill(shelter.fill);
    rect(shelter.x, shelter.y, shelter.width, shelter.height);
    pop();
}

function bounceShelter(fish, shelter) {
    // bounce off the shelter walls
    if (
        fish.x + fish.size / 2 >= shelter.x - 30 && //left
        fish.x - fish.size / 2 <= shelter.x + shelter.width + 30 && //right
        fish.y + fish.size / 2 >= shelter.y + shelter.height) {
        fish.velocity.x *= -1;
        fish.velocity.y *= -1;
    }
}

function drawNutriment(nutriment) {
    push();
    noStroke();
    fill(nutriment.fill);
    ellipse(nutriment.x, nutriment.y, nutriment.size);
    text(nutrimentString, nutriment.x - 23, nutriment.y + 16);
    pop();
}

function eatNutriment(nutriment) {
    for (let nutriment of nutriments) {
        const d = dist(traveler.x, traveler.y, nutriment.x, nutriment.y);
        if (d < traveler.size / 2 + nutriment.size) {
            // traveler grows  
            traveler.size += 10;
            // removes the eaten nutriment 
            const index = nutriments.indexOf(nutriment);
            nutriments.splice(index, 1);
            // created new nutriments (replacement)
            nutriments.push(createNutriment());
        }
    }
}

/**
 * Draws the cyan tokens the Traveler is supposed to collect 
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

function createCyanToken() {
    push();
    fill("#0bc8ed");
    ellipse(traveler.x + 10, traveler.y - 10, 30)
    pop();
}

function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0 // tokens array is empty
    ) {
        window.open("../surfaceLevel/index.html", "_self");
    }
}