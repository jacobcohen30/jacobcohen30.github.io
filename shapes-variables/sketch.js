

let characterX = 327.5;
let characterY = 262.5;
let characterSize = 30;
let coinSize = 45;
let collected1 = false;
let collected2 = false;
let collected3 = false;
let collected4 = false;
let r1 = 239;
let g1 = 223;
let b1 = 46;
let r2 = 239;
let g2 = 223;
let b2 = 46;
let r3 = 239;
let g3 = 223;
let b3 = 46;
let r4 = 239;
let g4 = 223;
let b4 = 46;

function setup() {
  createCanvas(635, 635);
}

function draw() {
  background(0);
  noStroke();

  //COINS//

  fill(r1, g1, b1);
  circle(37.5, 37.5, coinSize);
  fill(r2, g2, b2);
  circle(597.5, 37.5, coinSize);
  fill(r3, g3, b3);
  circle(37.5, 597.5, coinSize);
  fill(r4, g4, b4);
  circle(597.5, 597.5, coinSize);

  
  if (characterX <= 60 && characterY <= 60 && collected1==false) {
    r1 = 0;
    g1 = 0;
    b1 = 0;
    characterSize += 5;
    collected1 = true;
  }
  if (characterY <= 60 && characterX + characterSize >= 575 && collected2==false) {
    r2 = 0;
    g2 = 0;
    b2 = 0;
    characterSize += 5;
    collected2 = true;
  }
  if (characterX <= 60 && characterY + characterSize >= 575 && collected3==false) {
    r3 = 0;
    g3 = 0;
    b3 = 0;
    characterSize += 5;
    collected3 = true;
  }

  if (
    characterX + characterSize >= 575 &&
    characterY + characterSize >= 575 &&
    collected4==false
  ) {
    r4 = 0;
    g4 = 0;
    b4 = 0;
    characterSize += 5;
    collected4 = true;
  }

  fill("white");
  rect(75, 0, 5, 240);
  rect(155, 75, 485, 5);
  rect(75, 155, 490, 5);
  rect(0, 315, 155, 5);
  rect(155, 235, 5, 330);
  rect(155, 235, 150, 5);
  rect(380, 235, 260, 5);
  rect(235, 315, 330, 5);
  rect(455, 395, 185, 5);
  rect(380, 475, 185, 5);
  rect(455, 555, 185, 5);
  rect(380, 315, 5, 325);
  rect(75, 395, 5, 245);
  rect(155, 560, 155, 5);
  rect(235, 315, 5, 170);
  rect(310, 390, 5, 175);


  fill("#5795e5");
  rect(characterX, characterY, characterSize, characterSize);
  if (keyIsDown("w")||keyIsDown(UP_ARROW)) {
    characterY = characterY - 3;
  }
  if (keyIsDown("s")||keyIsDown(DOWN_ARROW)) {
    characterY = characterY + 3;
  }
  if (keyIsDown("d")||keyIsDown(RIGHT_ARROW)) {
    characterX = characterX + 3;
  }
  if (keyIsDown("a")||keyIsDown(LEFT_ARROW)) {
    characterX = characterX - 3;
  }


  if (
    characterX + characterSize >= 635 || characterX <= 0 ||
    characterY + characterSize >= 635 || characterY <= 0 ||
    (characterX <= 80 && characterX + characterSize >= 75 && 
     characterY <= 240 && characterY >= 0) ||
    (characterX + characterSize >= 155 && characterY >= 50 &&
      characterY <= 80) ||
    (characterX+characterSize >= 75 && characterX <= 565 &&
      characterY+characterSize >= 155 && characterY <= 160) ||
    (characterX >= 0 && characterX <= 155 &&
      characterY+characterSize >= 315 && characterY <= 320) ||
    (characterX+characterSize >= 155 && characterX <= 160 &&
      characterY+characterSize >= 235 && characterY <= 565) ||
    (characterX+characterSize >= 155 && characterX <= 305 &&
      characterY+characterSize >= 235 && characterY <= 240) ||
    (characterX+characterSize >= 380 && characterX <= 540 &&
      characterY+characterSize >= 235 && characterY <= 240) ||
    (characterX+characterSize >= 235 && characterX <= 565 &&
      characterY+characterSize >= 315 && characterY <= 320) ||
    (characterX+characterSize >= 455 && characterX <= 640 &&
      characterY+characterSize >= 395 && characterY <= 400) ||
    (characterX+characterSize >= 380 && characterX <= 565 &&
      characterY+characterSize >= 475 && characterY <= 480) ||
    (characterX+characterSize >= 455 && characterX <= 640 &&
      characterY+characterSize >= 555 && characterY <= 560) ||
    (characterX+characterSize >= 380 && characterX <= 385 &&
      characterY+characterSize >= 315 && characterY <= 640) ||
    (characterX+characterSize >= 75 && characterX <= 80 &&
      characterY+characterSize >= 395 && characterY <= 540) ||
    (characterX+characterSize >= 155 && characterX <= 310 &&
      characterY+characterSize >= 560 && characterY <= 565) ||
    (characterX+characterSize >= 235 && characterX <= 240 &&
      characterY+characterSize >= 315 && characterY <= 485) ||
    (characterX+characterSize >= 310 && characterX <= 315 &&
      characterY +characterSize>= 390 && characterY <= 465)
  ) {
    characterX = 327.5;
    characterY = 262.5;
    characterSize = 30;
    r1 = 239;
    r2 = 239;
    g1 = 223;
    g2 = 223;
    b1 = 46;
    b2 = 46;
    r3 = 239;
    g3 = 223;
    b3 = 46;
    r4 = 239;
    g4 = 223;
    b4 = 46;
    collected1 = false;
    collected2 = false;
    collected3 = false;
    collected4 = false;
  }
}
  
