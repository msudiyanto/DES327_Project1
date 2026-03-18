let picnicGrass;
let picnicBlanket;
let basket;
let bread;
let cheese;
let grapes;
let water;

let breadX = 230;
let breadY = 165;
let cheeseX = 285;
let cheeseY = 200;
let grapesX = 335;
let grapesY = 145;
let waterX = 290;
let waterY = 130;

let breadDone = false;
let cheeseDone = false;
let grapesDone = false;
let waterDone = false;

let buttonPressed = false;
let boxY = -300;

function preload() {
  picnicGrass = loadImage("images/picnicGrass.jpg");
  picnicBlanket = loadImage("images/picnicBlanket.jpg");
  basket = loadImage("images/basket.png");
  bread = loadImage("images/bread.png");
  cheese = loadImage("images/cheese.png");
  grapes = loadImage("images/grapes.png");
  water = loadImage("images/water.png");
}

function setup() {
  createCanvas(picnicGrass.width, picnicGrass.height);
}

function draw() {
//grass
  image(picnicGrass, 0, 0);

//text
  textAlign(CENTER);
  textSize(28);
  fill(255);
  text("Please help set up our picnic!", 306, 40);

//blanket
  image(picnicBlanket, 153, 51, 306, 306);

//basket
  image(basket, 196, 136, 220, 135);

//food
  image(bread, breadX, breadY, 56, 73);
  image(cheese, cheeseX, cheeseY, 56, 73);
  image(grapes, grapesX, grapesY, 56, 73);
  image(water, waterX, waterY, 64, 83);

//button
  if (breadDone && cheeseDone && grapesDone && waterDone) {
    fill(0, 200, 0);
  } else {
    fill(100);
  }
  rect(500, 350, 90, 40);
  fill(255);
  textSize(20);
  text("Finish", 545, 377);

  if (buttonPressed) {
    if (boxY < 45) {
      boxY = boxY + 8;
    }

    fill(255);
    rect(156, boxY, 300, 300);
    fill(0);
    textSize(20);
    text("Thank you for helping out!\nCome to our picnic this\nSaturday at Golden Gate Park!\n12pm-4pm", 306, boxY + 117);
  }
}

function mouseDragged() {
//bread
  if (mouseX > breadX && mouseX < breadX + 56 && mouseY > breadY && mouseY < breadY + 73) {
  
  //make centered
    breadX = mouseX - 28;
    breadY = mouseY - 36.5;

    breadDone = true;
  }

//cheese
  if (mouseX > cheeseX && mouseX < cheeseX + 56 && mouseY > cheeseY && mouseY < cheeseY + 73) {
    
  //make centered
    cheeseX = mouseX - 28;
    cheeseY = mouseY - 36.5;

    cheeseDone = true;
  }

//grapes
  if (mouseX > grapesX && mouseX < grapesX + 56 && mouseY > grapesY && mouseY < grapesY + 73) {
    
   //make centered
    grapesX = mouseX - 28;
    grapesY = mouseY - 36.5;

    grapesDone = true;
  }

//water
  if (mouseX > waterX && mouseX < waterX + 64 && mouseY > waterY && mouseY < waterY + 83) {
    
  //make centered
    waterX = mouseX - 32;
    waterY = mouseY - 41.5;

    waterDone = true;
  }
}

function mousePressed() {
  if (breadDone && cheeseDone && grapesDone && waterDone) {
    
  //within button  
    if (mouseX > 500 && mouseX < 590 && mouseY > 350 && mouseY < 390) {
      
    buttonPressed = true;
    }
  }
}
