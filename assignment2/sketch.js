function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(200, 230, 255);
  
  
  strokeWeight(2);
  
  fill(255, 220, 180);
  rect(285, 190, 30, 30);
  
  
  stroke(0);
  strokeWeight(34);
  line(220, 235, 165, 235);
  line(165, 235, 165, 180);

  line(380, 235, 435, 235);
  line(435, 235, 435, 180);
  
  stroke(255, 220, 180);
  strokeWeight(30);
  line(220, 235, 165, 235);
  line(165, 235, 165, 180);
  
  line(380, 235, 435, 235);
  line(435, 235, 435, 180);
  
  
  stroke(0);
  fill(255)
  strokeWeight(2);
  quad(210, 218, 390, 218, 330, 380, 270, 380);
  
  fill(0);
  rect(270, 380, 60, 20);
  
  fill(255, 220, 180);
  ellipse(300, 150, 130, 130);
  
  fill(0,0,0);
  ellipse(285, 160, 5, 3);
  ellipse(315, 160, 5, 3);
  
  noFill();
  ellipse(300, 180, 10, 6);
  
  stroke(0);
  strokeWeight(3);
  line(275, 150, 290, 150);
  line(310, 150, 325, 150);
  
  fill(150);
  arc(300, 140, 136, 113, PI, TWO_PI);
  
  line(232, 140, 410, 140);
  
  line(290, 110, 290, 130);
  line(290, 110, 310, 130);
  line(310, 110, 310, 130);
  
  noStroke();
  fill(255, 150, 150, 120);
  ellipse(260, 175, 25, 15);
  ellipse(340, 175, 25, 15);

  stroke(0);
  strokeWeight(2);
}