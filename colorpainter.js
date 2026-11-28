let video;

let eyeColor = [243, 235, 111]; //geel
let eyeColor2 = [232, 66, 14]; //rood
let eyeColor3 = [57, 240, 250]; //blauw
let eyeColor4 = [113, 211, 102]; //Groen

let skip = 0;
let counter = 0;

let stars = [];

let startTime;

function setup() {
  let canvas = createCanvas(960, 720);
  canvas.parent('canvas-container'); // Set the parent of the canvas
  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();

  startTime = millis();  // Set the start time when the setup runs
  
let fsButton = createButton('Toggle Fullscreen');
    fsButton.mousePressed(toggleFullScreen);
    fsButton.position(10, 10);
}



function toggleFullScreen() {
    let fs = fullscreen();
    fullscreen(!fs);
}


function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}



function draw() {
  fullscreen()
  translate(width, 0);
  scale(-1, 1);
  image(video, 0, 0, width, height);
  resetMatrix();

  video.loadPixels();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (counter % int(random(100, 400)) == 0) {
        let index = (x + y * width) * 4;
        let r = video.pixels[index];
        let g = video.pixels[index + 1];
        let b = video.pixels[index + 2];

        let d = dist(r, g, b, eyeColor[0], eyeColor[1], eyeColor[2]);
        let d2 = dist(r, g, b, eyeColor2[0], eyeColor2[1], eyeColor2[2]);
        let d3 = dist(r, g, b, eyeColor3[0], eyeColor3[1], eyeColor3[2]);
        let d4 = dist(r, g, b, eyeColor4[0], eyeColor4[1], eyeColor4[2]);

        if (d < 50 && skip % 1 == 0) {
          stars.push(new Star(width - x, y, eyeColor));
        }

        if (d2 < 80 && skip % 1 == 0) {
          stars.push(new Star(width - x, y, eyeColor2));
        }

        if (d3 < 55 && skip % 1 == 0) {
          stars.push(new Star(width - x, y, eyeColor3));
        }

        if (d4 < 69 && skip % 1 == 0) {
          stars.push(new Star(width - x, y, eyeColor4));
        }

        skip++;
      }
      counter++;
    }
  }

  // Update and display the stars
  for (let i = 0; i < stars.length; i++) {  // Change the loop direction to iterate from 0 to stars.length
    stars[i].display();
    if (millis() - stars[i].creationTime >0.5*   60 * 1000) { // 2 minutes in milliseconds
      stars.splice(i, 1);
      i--; // Decrement index to account for the removed item
    }
  }
}

class Star {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speedx = random(-0.9, 0.9);
    this.speedy = random(-0.9, 0.9);
    this.creationTime = millis(); // record the creation time of each star
  }

  updateColor() {
    let elapsedTime = millis() - startTime;
    let progress = constrain(elapsedTime / (0.5*60 * 100000), 0, 1); // 2 minutes in milliseconds
    let greyValue = lerp(0, 255, progress);
    this.color = this.color.map((value) => lerp(value, greyValue, progress));
  }

  display() {
    this.updateColor();
    fill(this.color);
    stroke(this.color);
    ellipse(this.x, this.y, 10, 10);
    this.x -= this.speedx;
    this.y -= this.speedy;
  }
}
