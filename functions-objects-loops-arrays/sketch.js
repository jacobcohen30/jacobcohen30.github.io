let characterX = 327.5;
let characterY = 262.5;
let characterSize = 30;
let coinSize = 45;

let coins = [
  { x: 37.5, y: 37.5, collected: false, fill: "yellow" },
  { x: 597.5, y: 37.5, collected: false, fill: "yellow" },
  { x: 37.5, y: 597.5, collected: false, fill: "yellow" },
  { x: 597.5, y: 597.5, collected: false, fill: "yellow" },
];

let walls = [
  { x: 75, y: 0, w: 5, h: 240 },
  { x: 155, y: 75, w: 485, h: 5 },
  { x: 75, y: 155, w: 490, h: 5 },
  { x: 0, y: 315, w: 155, h: 5 },
  { x: 155, y: 235, w: 5, h: 330 },
  { x: 155, y: 235, w: 150, h: 5 },
  { x: 380, y: 235, w: 260, h: 5 },
  { x: 235, y: 315, w: 330, h: 5 },
  { x: 455, y: 395, w: 185, h: 5 },
  { x: 380, y: 475, w: 185, h: 5 },
  { x: 455, y: 555, w: 185, h: 5 },
  { x: 380, y: 315, w: 5, h: 325 },
  { x: 75, y: 395, w: 5, h: 245 },
  { x: 155, y: 560, w: 155, h: 5 },
  { x: 235, y: 315, w: 5, h: 170 },
  { x: 310, y: 390, w: 5, h: 175 },
];

function setup() {
  createCanvas(635, 635);
}
function drawCoin(x, y) {
  circle(x, y, coinSize);
}
function drawWall(x, y, w, h) {
  fill("white");
  rect(x, y, w, h);
}
function draw() {
  background(0);
  noStroke();

  // COINS //
  for (let i = 0; i < coins.length; i++) {
    fill(coins[i].fill);
    drawCoin(coins[i].x, coins[i].y);

    let touchingCoin =
      (i == 0 && characterX <= 60 && characterY <= 60) ||
      (i == 1 && characterY <= 60 && characterX + characterSize >= 575) ||
      (i == 2 && characterX <= 60 && characterY + characterSize >= 575) ||
      (i == 3 && characterX + characterSize >= 575 &&characterY + characterSize >= 575);

    if (touchingCoin && coins[i].collected == false) {
      coins[i].fill = "black";
      coins[i].collected = true;
      characterSize += 5;
    }
  }

  // WALLS //
  for (let i = 0; i < walls.length; i++) {
    drawWall(walls[i].x, walls[i].y, walls[i].w, walls[i].h);
  }

  // CHARACTER //
  fill("#5795e5");
  rect(characterX, characterY, characterSize, characterSize);

  if (keyIsDown(UP_ARROW) || keyIsDown("w")) {
    characterY -= 3;
  }
  if (keyIsDown(DOWN_ARROW) || keyIsDown("s")) {
    characterY += 3;
  }
  if (keyIsDown(RIGHT_ARROW) || keyIsDown("d")) {
    characterX += 3;
  }
  if (keyIsDown(LEFT_ARROW) || keyIsDown("a")) {
    characterX -= 3;
  }

  // EDGE/WALL COLLISION //
  let hitWall =
    characterX + characterSize >= 635 ||
    characterX <= 0 ||
    characterY + characterSize >= 635 ||
    characterY <= 0;

  for (let i = 0; i < walls.length && hitWall == false; i++) {
    

    if (
      characterX + characterSize >= walls[i].x &&
      characterX <= walls[i].x + walls[i].w &&
      characterY + characterSize >= walls[i].y &&
      characterY <= walls[i].y + walls[i].h
    ) {
      hitWall = true;
    }
  }

  if (hitWall == true) {
    characterX = 327.5;
    characterY = 262.5;
    characterSize = 30;

    for (let i = 0; i < coins.length; i++) {
      coins[i].collected = false;
      coins[i].fill = "yellow";
    }
  }
  //WINNING SCREEN//
  if (
    coins[0].collected &&
    coins[1].collected &&
    coins[2].collected &&
    coins[3].collected
  ) {
    fill("white");
    rect(0, 0, 635, 635);
    fill("black");
    textSize(50);
    text("You Win!", 200, 350);
    noStroke();
    fill("yellow");
    for (i = 1; i < 5; i++) {
      circle(100 * i + 50, 400, 45);
    }
  }
}
