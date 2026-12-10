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
let waterLevelImg; // underwater world 

// Text to display in the different corners of the canavs
let welcomeString = "You survived! You are now in the Underwater. "
let gameString = "Collect all the white tokens to unlock the exit. Careful, the fish bite. You can collect the red hearts ❤️ to heal.";
let tauntString = "Is it getting harder to move yet?";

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

// WATER LEVEL
// ground (sand) the Traveler walks on
const sand = {
    // color 
    fill: ("#021e19"),
    // position and dimensions
    x: 0,
    y: 800,
    width: 1400,
    height: 100,
}

// White shelter the Traveler starts this level in (three white rectangles)
const shelter1 = { // left side
    // color 
    fill: ("#ffffff"),
    // position and dimensions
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

// colorful fish the Traveler must avoid
let fishes = [];

// red hearts the Traveler can collect to heal (grow it's size back)
let nutriments = [];

// text (emoji) that essentially makes the nutriments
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

/**
 * Creates and returns a randomized fish that will swim across the canvas
 */
function createFish() {
    const newFish = {
        // position and dimension
        x: random(500, 1200),
        y: random(400, 600),
        size: random(50, 100),
        // color
        fill: {
            r: random(0, 255),
            g: random(0, 255),
            b: random(0, 255),
        },
        // movement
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

/**
 * Creates and returns a randomized nutriment the Traveler can collect to heal
 * Those are the properties of the white ellipses that are behind the nutrimentString "❤️"
 */
function createNutriment() {
    const newNutriment = {
        // psoition and dimension
        x: random(50, 1350),
        y: random(50, 800),
        size: 30,
        // color 
        fill: ("#ffffff"),
    };
    return newNutriment;
}

/**
 * Creates a horizontal canvas, loads the background image, and adds 15 fish and 3 nutriments to start with 
*/
async function setup() {
    // creates the canvas
    createCanvas(1400, 900);

    // loads the backrgound image
    waterLevelImg = await loadImage("assets/images/water_level.jpeg");

    // creates 15 fish to start with 
    for (let i = 0; i < 15; i++) {
        fishes.push(createFish());
    }

    // creates 3 nutrimnets to start with 
    for (let i = 0; i < 3; i++) {
        nutriments.push(createNutriment());
    }
}

/**
 * Displays the backrground image and draws the sand (on which the Traveler can walk on)
 * Displays the Traveler, makes him affected by gravity and controled by the arrows on the keyboard
 * Creates the white sheler that protects the Traveler at the begining of the level 
 * Draws the 15 fish the Traveler must avoid (they make him shrink)
 * Draws the 3 nutriments the Traveler can consume to heal (grow back in size)
 * Draws the tokens the Traveler must collect and erases them once they're touched
 * Displays the text 
 * Once the Traveler collects the tokens and reaches the exit, runs the Surface Level
*/
function draw() {
    background("#8bace9");

    image(waterLevelImg, 0, 0);

    // gravity and ground (sand)
    forceGravity();
    forceLand()
    createSand();

    // white shelter 
    shelter(shelter1);
    shelter(shelter2);
    shelter(shelter3);

    // fish 
    for (let fish of fishes) {
        bounceShelter(fish, shelter1);
        bounceShelter(fish, shelter2);
        bounceShelter(fish, shelter3);
        biteFish(fish);
        wrapFish(fish);
        swimFish(fish);
        drawFish(fish);
    }

    // nutriments 
    for (let nutriment of nutriments) {
        eatNutriment(nutriment);
        drawNutriment(nutriment);
    }

    // white tokens
    for (const token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    // Traveler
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

    // runs the Surface Level 
    nextLevel();

    // Moves the Traveler left and right with the arrows on the keyboard
    // right
    if (keyIsDown(RIGHT_ARROW)) {
        traveler.x += 3;
    }
    // left
    if (keyIsDown(LEFT_ARROW)) {
        traveler.x -= 3;
    }

    // text setting for the Nutriment String
    textSize(45); // big enough to cover the white ellipses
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
 * Makes the Traveler land on the sand and not fall through the canvas
 */
function forceLand() {
    const land = (height - sand.height)
    if (traveler.y + traveler.size / 2 >= land) {
        traveler.y = land - traveler.size / 2;
    }
}

/**
 * Makes the Traveler jump/fly when "arrow up" is pressed on the keyboard
 */
function keyPressed() {
    if (keyCode === 38) {
        traveler.gravitySpeed = -10; // lower than in the lavaLevel (it gets harder to move)
    }
}

/**
 * Draws the sand (ground the Traveler walks on) according to it's properties
 */
function createSand() {
    push();
    noStroke();
    fill(sand.fill);
    rect(sand.x, sand.y, sand.width, sand.height);
    pop();
}

/**
 * Draws the 15 fish that swim across the canvas
 */
function drawFish(fish) {
    push();
    noStroke();
    fill(fish.fill.r, fish.fill.g, fish.fill.b);
    ellipse(fish.x, fish.y, fish.size);
    pop();
}

/**
 * Moves the fish by their velocity and adds an acceleration to their movement 
 * Constrains the fish to the top and bottom part of the canvas (makes them bouce off them)
 */
function swimFish(fish) {
    // moves the fish by it's velocity 
    fish.x += fish.velocity.x;
    fish.y += fish.velocity.y;

    // adds an acceleration to the fish velocity 
    fish.velocity.x += fish.acceleration.x;
    fish.velocity.y += fish.acceleration.y;

    // constrains the fish velocity so that they don't swim too fast 
    fish.velocity.x = constrain(fish.velocity.x, -5, 5);
    fish.velocity.y = constrain(fish.velocity.y, -3, 3);

    // bounce (top and bottom of the canvas)
    if (fish.y - (fish.size / 2) < 0 || fish.y + (fish.size / 2) > sand.y) {
        fish.velocity.y *= -1;
    }
}

/**
 * If the fish goes off the canvas (left or right), wraps it around
 */
function wrapFish(fish) {
    if ((fish.x + (fish.size / 2)) < 0 || fish.x - (fish.size / 2) > width) {
        fish.x = width - fish.x;
    }
}

/**
 * Checks the overlap between the Traveler and the fish 
 * If the Traveler gets too small, runs the returnOrigin function
 */
function biteFish(fish) {
    for (let fish of fishes) {
        const d = dist(traveler.x, traveler.y, fish.x, fish.y);
        if (d < traveler.size / 2 + fish.size) {
            traveler.size -= 0.05; // Traveler shrinks
        }

        // if the Travler's size is inferior to 5, runs the returnOrigin function
        if (traveler.size < 5) {
            returnOrigin();
        }
    }
}

/**
 * If the Traveler's size gets inferior to 5, his color changes to red
 * 1.5 seconds later, he returns to his original position, turns back to black and goes to his original size
 */
function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red

    setTimeout(function () {
        traveler.x = 70; // original position
        traveler.y = 700;
        traveler.fill = 'black' // fill turns back to black
        traveler.size = 100; // goes back to original size 
    }, 1500); // ... 1.5s later 
}

/**
 * Draws the white shelter that protects the Traveler from the fish attacks 
 */
function shelter(shelter) {
    push();
    noStroke();
    fill(shelter.fill);
    rect(shelter.x, shelter.y, shelter.width, shelter.height);
    pop();
}

/**
 * Makes the fish bouce off the shelter (doesn't allow them to get inside)
 */
function bounceShelter(fish, shelter) {
    if (
        fish.x + fish.size / 2 >= shelter.x - 30 && // left
        fish.x - fish.size / 2 <= shelter.x + shelter.width + 30 && // right
        fish.y + fish.size / 2 >= shelter.y + shelter.height) { // top
        fish.velocity.x *= -1;
        fish.velocity.y *= -1;
    }
}

/**
 * Draws the nutriments the Traveler can collect to heal (grow in size) 
 */
function drawNutriment(nutriment) {
    push();
    noStroke();
    fill(nutriment.fill);
    ellipse(nutriment.x, nutriment.y, nutriment.size);
    text(nutrimentString, nutriment.x - 23, nutriment.y + 16); // puts the ❤️ emoji over the white ellipse
    pop();
}

/**
 * Checks if the Traveler touches any of the nutriments
 * If so, makes the traveler grow in size, removes the touched nutriment and creates a new one to replace it
 */
function eatNutriment(nutriment) {
    // checks if there is an overlap between the Traveler and the nutriments 
    for (let nutriment of nutriments) {
        const d = dist(traveler.x, traveler.y, nutriment.x, nutriment.y);
        if (d < traveler.size / 2 + nutriment.size / 2) {
            // Traveler grows  
            traveler.size += 20;
            // removes the eaten nutriment 
            const index = nutriments.indexOf(nutriment);
            nutriments.splice(index, 1);
            // creates a new nutriment to replace the touched one
            nutriments.push(createNutriment());
        }
    }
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
 * Runs the Surface Level once the Traveler collects all the tokens and reaches the exit (right edge of the canvas)
 */
function nextLevel() {
    if (traveler.x - traveler.size > width &&
        tokens.length == 0 // tokens array is empty
    ) {
        window.open("../surfaceLevel/index.html", "_self");
    }
}