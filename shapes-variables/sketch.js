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