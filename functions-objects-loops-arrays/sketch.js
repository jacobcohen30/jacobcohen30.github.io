let characterX = 327.5;
let characterY = 262.5;
let characterSize = 30;
let coinSize = 45;

let coins = [
  { x: 37.5,  y: 37.5,  collected: false, r: 239, g: 223, b: 46 },
  { x: 597.5, y: 37.5,  collected: false, r: 239, g: 223, b: 46 },
  { x: 37.5,  y: 597.5, collected: false, r: 239, g: 223, b: 46 },
  { x: 597.5, y: 597.5, collected: false, r: 239, g: 223, b: 46 }
];

let walls = [
  { x: 75,  y: 0,   w: 5,   h: 240 },
  { x: 155, y: 75,  w: 485, h: 5 },
  { x: 75,  y: 155, w: 490, h: 5 },
  { x: 0,   y: 315, w: 155, h: 5 },
  { x: 155, y: 235, w: 5,   h: 330 },
  { x: 155, y: 235, w: 150, h: 5 },
  { x: 380, y: 235, w: 260, h: 5 },
  { x: 235, y: 315, w: 330, h: 5 },
  { x: 455, y: 395, w: 185, h: 5 },
  { x: 380, y: 475, w: 185, h: 5 },
  { x: 455, y: 555, w: 185, h: 5 },
  { x: 380, y: 315, w: 5,   h: 325 },
  { x: 75,  y: 395, w: 5,   h: 245 },
  { x: 155, y: 560, w: 155, h: 5 },
  { x: 235, y: 315, w: 5,   h: 170 },
  { x: 310, y: 390, w: 5,   h: 175 }
];

function setup() {
  createCanvas(635, 635);
}

function draw() {
  background(0);
  noStroke();

  // Draw coins and collect them.
  for (let i = 0; i < coins.length; i++) {
    let coin = coins[i];

    fill(coin.r, coin.g, coin.b);
    circle(coin.x, coin.y, coinSize);

    let touchingCoin =
      (i === 0 && characterX <= 60 && characterY <= 60) ||
      (i === 1 && characterY <= 60 && characterX + characterSize >= 575) ||
      (i === 2 && characterX <= 60 && characterY + characterSize >= 575) ||
      (i === 3 && characterX + characterSize >= 575 && characterY + characterSize >= 575);

    if (touchingCoin && !coin.collected) {
      coin.r = 0;
      coin.g = 0;
      coin.b = 0;
      coin.collected = true;
      characterSize += 5;
    }
  }

  // Draw walls.
  fill("white");
  for (let i = 0; i < walls.length; i++) {
    rect(walls[i].x, walls[i].y, walls[i].w, walls[i].h);
  }

  // Draw and move the character.
  fill("#5795e5");
  rect(characterX, characterY, characterSize, characterSize);

  if (keyIsDown(UP_ARROW)) characterY -= 3;
  if (keyIsDown(DOWN_ARROW)) characterY += 3;
  if (keyIsDown(RIGHT_ARROW)) characterX += 3;
  if (keyIsDown(LEFT_ARROW)) characterX -= 3;

  // Check screen edges.
  let hitWall =
    characterX + characterSize >= 635 ||
    characterX <= 0 ||
    characterY + characterSize >= 635 ||
    characterY <= 0;

  // Check collision with each wall.
  for (let i = 0; i < walls.length && !hitWall; i++) {
    let wall = walls[i];

    if (
      characterX + characterSize >= wall.x &&
      characterX <= wall.x + wall.w &&
      characterY + characterSize >= wall.y &&
      characterY <= wall.y + wall.h
    ) {
      hitWall = true;
    }
  }

  // Reset after a collision.
  if (hitWall) {
    characterX = 327.5;
    characterY = 262.5;
    characterSize = 30;

    for (let i = 0; i < coins.length; i++) {
      coins[i].collected = false;
      coins[i].r = 239;
      coins[i].g = 223;
      coins[i].b = 46;
    }
  }
}