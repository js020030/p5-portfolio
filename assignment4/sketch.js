function setup() {
  createCanvas(600, 400);
  noStroke();

  colorMode(HSB, 360, 100, 100, 100);
  
  frameRate(30);
}

function draw() {
  background(0);
  
  let t = frameCount;

  let pulse = sin(t * 0.03) * 12;

  let ringMove = sin(t * 0.02) * 8;

  let glow = map(sin(t * 0.04), -1, 1, 70, 100);
  
  let planetHue = (t * 0.5) % 360;

  drawStar(140, 340, 2, 60);
  drawStar(66, 240, 1, 200);
  drawStar(500, 350, 3, 0);
  drawStar(520, 170, 1, 120);

  let movingX = 500 + sin(t * 0.02) * 40;
  let movingY = 80 + cos(t * 0.03) * 20;

  drawCrossStar(movingX, movingY, 10, 280);


  fill(45, 30, 95);
  ellipse(300, 200 + ringMove, 560, 30);

  fill(45, 20, 100);
  ellipse(300, 200 + ringMove, 510, 20);


  fill(planetHue, 25, 95);
  ellipse(300, 200, 345 + pulse, 150 + pulse * 0.3);

  fill(planetHue, 20, 85);
  ellipse(300, 200, 320 + pulse, 310 + pulse);

  fill(0, 0, 0);
  ellipse(300, 200, 315 + pulse, 305 + pulse);

  fill(planetHue, 15, 100);
  ellipse(300, 200, 300 + pulse, 300 + pulse);

  fill(0, 0, 0);
  ellipse(300, 200, 292 + pulse, 292 + pulse);

  fill(planetHue, 10, 100);
  ellipse(300, 200, 288 + pulse, 288 + pulse);

  fill(0, 0, 0);
  ellipse(300, 200, 285 + pulse, 285 + pulse);

  fill(50, 10, 100);
  ellipse(300, 200, 278 + pulse, 278 + pulse);


  fill(0, 0, 0);
  ellipse(300, 200, 248 + pulse * 0.5, 248 + pulse * 0.5);

  fill(0, 0, 100);
  ellipse(300, 200, 243 + pulse * 0.5, 243 + pulse * 0.5);

  fill(0, 0, 40);
  ellipse(300, 200, 210 + pulse * 0.3, 210 + pulse * 0.3);

  fill(40, 20, 100);
  ellipse(300, 200, 188 + pulse * 0.2, 188 + pulse * 0.2);


  fill(planetHue, 80, glow);
  ellipse(
    300 + sin(t * 0.02) * 2,
    200 + cos(t * 0.02) * 2,
    185 + pulse * 0.4,
    185 + pulse * 0.4
  );


  noFill();

  strokeWeight(2);

  for (let i = 0; i < 3; i++) {
    stroke((planetHue + i * 40) % 360, 80, 100, 40);

    let wave = (t * 2 + i * 40) % 320;

    ellipse(300, 200, wave, wave);
  }

  noStroke();


  drawCrossStar(120, 100, 10, 0);

  drawCrossStar(50, 60, 10, 60);
}

function drawStar(x, y, baseSize, hue) {
  let s = baseSize + sin(frameCount * 0.1 + x) * 1.5;

  fill(hue, 80, 100);

  ellipse(x, y, s);
}


function drawCrossStar(x, y, size, hue) {

  let pulse = sin(frameCount * 0.08 + x) * 2;

  fill(hue, 80, 100);

  triangle(x, y - size - pulse, x - 2, y, x + 2, y);
  triangle(x, y + size + pulse, x - 2, y, x + 2, y);

  triangle(x - size - pulse, y, x, y - 2, x, y + 2);
  triangle(x + size + pulse, y, x, y - 2, x, y + 2);
}

function keyPressed() {
  if(key === 's') {
    saveGif('planet_animation', 5);
  }
}