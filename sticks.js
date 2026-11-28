
let sticks = [];
let numSticks = 5;
let allSticksDone = false;
let sketchStarted = false;

let runCount = 0;
let counterUpdated = false;
let startRequested = false;

window.onload = function() {
  document.getElementById('startButton')
    .addEventListener('click', async function() {

      if (startRequested || sketchStarted) return;

      startRequested = true;

      try {
        const response = await fetch('teller.php', {
          cache: 'no-store'
        });

        if (!response.ok) {
          throw new Error('Teller ophalen mislukt');
        }

        const data = await response.json();

        if (!Number.isInteger(data.runCount)) {
          throw new Error('Ongeldig generatienummer ontvangen');
        }

        runCount = data.runCount;
        counterUpdated = true;
        sketchStarted = true;

        loop();

      } catch (error) {
        console.error(error);
        alert('De teller kon niet worden bijgewerkt. Probeer opnieuw.');
        startRequested = false;
      }
    });
};

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent('canvas-container');
  background(255);

  // Bepaal het aantal sticks voor deze generatie.
  numSticks = 5 + floor(random(15));

  strokeCap(SQUARE);

  // Maak de sticks aan.
  for (let i = 0; i < numSticks; i++) {
    sticks.push(new Stick());
  }

  // Wacht op de klik op Start.
  noLoop();
}

function draw() {
  if (!sketchStarted) return;

  background(255);

  let completedSticks = 0;

  for (let stick of sticks) {
    if (!stick.isDone) {
      stick.move();
      stick.checkIfDone();
    }

    if (stick.isDone) {
      completedSticks++;
    }

    stick.display();
  }

  // Toon het generatienummer.
  displayRunCount();

  // Controleer of alle sticks klaar zijn.
  if (
    completedSticks === sticks.length &&
    !allSticksDone
  ) {
    allSticksDone = true;

    // Sla de afbeelding op met het generatienummer.
    saveCanvas('myStarPattern_' + runCount, 'png');

    // Stop de animatie.
    noLoop();
  }
}

class Stick {
  constructor() {
    this.length = random(20, width - 30);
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
    // Beweeg horizontaal of verticaal.
    if (this.isMovingHorizontally) {
      this.x += this.moveSpeed *
        (random([true, false]) ? 1 : -1);
    } else {
      this.y += this.moveSpeed *
        (random([true, false]) ? 1 : -1);
    }

    // Roteer de stick.
    this.angle += this.rotSpeed;

    this.moveCount++;
  }

  checkIfDone() {
    if (this.moveCount > 60) {
      this.isDone = true;
    }
  }

  display() {
    push();

    translate(this.x, this.y);
    rotate(this.angle);

    stroke(0);
    strokeWeight(15);

    line(
      0,
      -this.length / 2,
      0,
      this.length / 2
    );

    pop();
  }
}

function displayRunCount() {
  fill(0);
  noStroke();
  textSize(16);

  text(
    'No: ' + (counterUpdated ? runCount : '...') + '/infinity',
    10,
    height - 10
  );
}
