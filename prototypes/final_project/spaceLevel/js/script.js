/**
 * Sabotage
 * Sofia Allashukurova
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

// Background image used for the Space Level 
let spaceLevelImg; // space 

// Text to display in the different corners of the canavs
let welcomeString = "Well, there's not much higher you can go, is there?"
let gameString = "You know what to do by now. Be careful around the meteors, you might get burned.";
let tauntString = "Have you had enough already? You can barely move as it is…";


const traveler = {
    fill: ('white'),
    // position
    x: 100,
    y: 0,
    size: 100,
    // movement - does not move at first
    velocity: {
        x: 0,
        y: 0,
    },
    gravity: 0.8,
    gravitySpeed: 0,
}

const platform = {
    fill: ("#3f4b67"),
    x: 10,
    y: 500,
    width: 200,
    height: 50,
}

let meteors = [];

let tokens = [
    { x: 80, y: 750, size: 30, fill: ("#f6230b") },
    { x: 400, y: 450, size: 30, fill: ("#f6230b") },
    { x: 720, y: 310, size: 30, fill: ("#f6230b") },
    { x: 1080, y: 650, size: 30, fill: ("#f6230b") },
    { x: 1300, y: 350, size: 30, fill: ("#f6230b") }
]

// time between the meteors 
let meteorDelay = 0.5 * 2000;

function addMeteor() {
    const meteor = createMeteor();
    meteors.push(meteor);

    //set the new timeout 
    setTimeout(addMeteor, meteorDelay);
}

function createMeteor() {
    const newMeteor = {
        x: random(0, 1400),
        y: -200,
        size: random(50, 250),
        fill: ("#480f77"),
        velocity: {
            x: random(-5, 5),
            y: random(1, 5),
        },
        acceleration: {
            x: random(-0.05, 0.1),
            y: random(0.05, 0.1),
        }
    };
    return newMeteor;
}

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1400, 900);

    // loads the backrgound image
    spaceLevelImg = await loadImage("assets/images/spaceLevel.jpeg");

    setTimeout(addMeteor, meteorDelay);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#010711");



    image(spaceLevelImg, 0, 0);

    forceGravity();

    stayOnPlatform();
    createPlatform();

    for (let token of tokens) {
        collectTokens(token);
        drawToken(token);
    }

    for (let meteor of meteors) {
        hitTraveler(meteor);
        fallMeteor(meteor);
        drawMeteor(meteor);
    }

    // text to display
    push();
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(40);
    text(welcomeString, 470, 100);
    pop();

    push();
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(36);
    text(gameString, width / 2, 850);
    pop();

    push();
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(30);
    text(tauntString, 440, 150);
    pop();

    nextLevel();

    // for all states
    createTraveler();
    createCyanToken();
    createWhiteToken();
    createYellowToken();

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
        traveler.gravitySpeed = -10;
    }
    // arrow down
    if (keyCode === 40) {
        traveler.gravitySpeed = 10;
    }
}

function createPlatform() {
    push();
    fill(platform.fill);
    rect(platform.x, platform.y, platform.width, platform.height);
    pop();

    if (
        stayOnPlatform() &&
        traveler.gravitySpeed > 0 && // traveler going down 
        traveler.y < platform.y) {
        traveler.y = platform.y - traveler.size / 2;
        traveler.gravitySpeed = 0; // stops moving up or down 
    }

    else if (
        stayOnPlatform() &&
        traveler.gravitySpeed < 0 && // traveler going up
        traveler.y > platform.y + platform.height) {
        traveler.y = platform.y + platform.height + traveler.size / 2;
        traveler.gravitySpeed = 0;
    }
}

function stayOnPlatform() {
    return (
        traveler.x - traveler.size / 2 < platform.x + platform.width &&
        traveler.x + traveler.size / 2 > platform.x &&
        traveler.y - traveler.size / 2 < platform.y + platform.height &&
        traveler.y + traveler.size / 2 > platform.y
    );
}

function drawToken(token) {
    push();
    noStroke();
    fill(token.fill);
    ellipse(token.x, token.y, token.size);
    pop();
}

function collectTokens(token) {
    for (let token of tokens) {
        const d = dist(traveler.x, traveler.y, token.x, token.y);
        if (d < traveler.size / 2 + token.size) {
            const index = tokens.indexOf(token);
            tokens.splice(index, 1);
        }
    }
}

function drawMeteor(meteor) {
    push();
    stroke("#ce764a");
    strokeWeight(5);
    fill(meteor.fill);
    ellipse(meteor.x, meteor.y, meteor.size);
    pop();
}

function fallMeteor(meteor) {
    meteor.x += meteor.velocity.x;
    meteor.y += meteor.velocity.y;

    meteor.velocity.x += meteor.acceleration.x;
    meteor.velocity.y += meteor.acceleration.y;
}

function hitTraveler(meteor) {
    for (let meteor of meteors) {
        const d = dist(traveler.x, traveler.y, meteor.x, meteor.y);
        if (d < traveler.size / 2 + meteor.size / 2) {
            returnOrigin();
        }
    }
}

function returnOrigin() {
    traveler.fill = "#ff2200"; // changes to red

    setTimeout(function () {
        traveler.fill = 'white' // fill turns back to black
        traveler.x = 100;
        traveler.y = 400;
    }, 2000); // ... 1.5s later 
}

/**
 * Draws the cyan token the Traveler has collected in the previous Levels 
 */
function createCyanToken() {
    push();
    fill("#0bc8ed");
    ellipse(traveler.x + 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the white token the Traveler has collected in the previous Levels 
 */
function createWhiteToken() {
    push();
    fill("#ffffff");
    ellipse(traveler.x - 10, traveler.y - 10, 30) // always on the Traveler
    pop();
}

/**
 * Draws the yellow token the Traveler has collected in the previous Levels 
 */
function createYellowToken() {
    push();
    fill("#f2ff02");
    ellipse(traveler.x, traveler.y + 10, 30) // always on the Traveler
    pop();
}

function nextLevel() {
    if (traveler.x - traveler.size > width) {
        window.open("../voidLevel/index.html", "_self");
    }
}