let sticks = [];
let numSticks = 5;
let allSticksDone = false;
let sketchStarted = false


window.onload = function() {
    document.getElementById('startButton').addEventListener('click', function() {
        sketchStarted = true;
        loop(); // Starts the draw loop
    });
}

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent('canvas-container');
  background(255);
  
    // Initialize or retrieve the run count
  runCount = getItem('runCount') + 1;
  if (runCount === null) {
    runCount = 0;
  }
  
  numSticks = numSticks + random(15);
  strokeCap(SQUARE);
  // Initialize sticks with random properties
  for (let i = 0; i < numSticks; i++) {
    sticks.push(new Stick());
  }
}

function draw() {
  if (sketchStarted) {
    background(255);
    let completedSticks = 0;
    for (let stick of sticks) {
      if (!stick.isDone) {
        stick.move();
        stick.checkIfDone();
      } else {
        completedSticks++;
      }
      stick.display();
    }
    
      // Display the run count
    displayRunCount();

    // Check if all sticks are done
    if (completedSticks === sticks.length && !allSticksDone) {
      allSticksDone = true;
      saveCanvas('myStarPattern_' + runCount, 'png'); // Save the canvas with run count
      noLoop(); // Stop the draw loop
      updateRunCount(); // Update the run count
    }
  }
}

class Stick {
  constructor() {
    this.length = random(20, width-30);
    this.x = width / 2;
    this.y = height / 2;
    this.originalAngle = random(TWO_PI);
    this.angle = this.originalAngle;
    this.moveSpeed = random(1, 3);
    this.rotSpeed = random(0.01, 0.05);
    this.isMovingHorizontally = random([true, false]);
    this.moveCount = 0;
    this.isDone = false;
  }

  move() {
    // Move horizontally or vertically
    if (this.isMovingHorizontally) {
      this.x += this.moveSpeed * (random([true, false]) ? 1 : -1);
    } else {
      this.y += this.moveSpeed * (random([true, false]) ? 1 : -1);
    }
    // Rotate
    this.angle += this.rotSpeed;
    this.moveCount++;
  }

  checkIfDone() {
    if (this.moveCount > 60) { // Adjust this value to control the length of the animation
      this.isDone = true;
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);
    stroke(0);
    strokeWeight(15);
    line(0, -this.length / 2, 0, this.length / 2);
    pop();
  }
}

function displayRunCount() {
  fill(0);
  textSize(16);
  text("No: " + runCount + "/infinity", 10, height - 10);
}

function updateRunCount() {
  runCount++;
  storeItem('runCount', runCount);
}
