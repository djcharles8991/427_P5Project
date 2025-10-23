let smile = {
  x: 0,
  y: 0,
  s: 1,
  v: 5,
  w: 0,
  h: 0,

  displaySmile: function() {
    strokeWeight(3);
    stroke('white');
    fill('yellow');
    circle(this.x + 500, this.y + 600, this.s * 100);

    fill('black');
    circle(this.x + 480, this.y + 585, this.s * 20);
    circle(this.x + 520, this.y + 585, this.s * 20);
    arc(this.x + 500, this.y + 620, this.w + 50, this.h + 20, 0, 180);
  },

  move: function() {
    let newX = this.x;
    let newY = this.y;

    if (keyIsDown(LEFT_ARROW)) newX -= this.v;
    if (keyIsDown(RIGHT_ARROW)) newX += this.v;
    if (keyIsDown(UP_ARROW)) newY -= this.v;
    if (keyIsDown(DOWN_ARROW)) newY += this.v;

    if (!checkCollision(newX + 450, newY + 550, 100, 100, obstacles)) {
      this.x = newX;
      this.y = newY;
    }
  },

  getPos: function() {
    return { x: this.x + 500, y: this.y + 600 };
  }
};

function createGhost(x, y, speed) {
  return {
    x: x,
    y: y,
    s: 1,
    v: speed,
    w: 0,
    h: 0,

    displayGhost: function() {
      noStroke();
      fill('ghostwhite');
      ellipse(this.x + 200, this.y + 200, 70, 70);
      ellipse(this.x + 185, this.y + 225, 20, 30);
      ellipse(this.x + 200, this.y + 225, 20, 30);
      ellipse(this.x + 215, this.y + 225, 20, 30);

      fill('black');
      circle(this.x + 190, this.y + 200, this.s * 10);
      circle(this.x + 210, this.y + 200, this.s * 10);
    },

    moveToward: function(targetX, targetY, obstacles) {
      let dx = targetX - (this.x + 200);
      let dy = targetY - (this.y + 200);
      let d = dist(0, 0, dx, dy);
      if (d > 0) {
        let newX = this.x + (dx / d) * this.v;
        let newY = this.y + (dy / d) * this.v;

        if (!checkCollision(newX + 165, newY + 165, 70, 70, obstacles)) {
          this.x = newX;
          this.y = newY;
        }
      }
    },

    getPos: function() {
      return { x: this.x + 200, y: this.y + 200 };
    }
  };
}

let obstacles = [
  { x: 200, y: 300, w: 200, h: 50 },
  { x: 600, y: 500, w: 150, h: 150 },
  { x: 400, y: 150, w: 300, h: 40 },
  { x: 250, y: 700, w: 400, h: 60 },
  { x: 750, y: 700, w: 400, h: 120 },
  { x: 0, y:0, w:10, h: 1000 },//leftwall
  { x: 1280, y:0, w:10, h: 1000 },//rightwall
  { x: 0, y:0, w:1280, h: 10 },//ceiling
  { x: 0, y:800, w:1280, h: 10 },//floor
  
];

function checkCollision(x, y, w, h, obstacles) {
  for (let o of obstacles) {
    if (
      x < o.x + o.w &&
      x + w > o.x &&
      y < o.y + o.h &&
      y + h > o.y
    ) {
      return true;
    }
  }
  return false;
}

let ghosts = [];
let gameState = "start";

function setup() {
  createCanvas(1280, 800);
  angleMode(DEGREES);
  textAlign(CENTER, CENTER);
  textSize(64);

  ghosts.push(createGhost(100, 50, 1.5));
  ghosts.push(createGhost(500, 500, 2));
  ghosts.push(createGhost(800, 800, 3));
  ghosts.push(createGhost(600, 200, 3));
  ghosts.push(createGhost(800, 100, 3));
}

function draw() {
  background(0);

  if (gameState === "start") {
    fill('LIGHTBLUE');
    text("GHOST TAG", width / 2, height / 2 - 60);
    textSize(32);
    fill('white');
    text("Use arrow keys to move", width / 2, height / 2);
    fill('green');
    text("Press SPACE to start", width / 2, height / 2 + 60);
  ghosts.push(createGhost(100, 50, 1.5));
  ghosts.push(createGhost(500, 500, 2));
  ghosts.push(createGhost(800, 800, 3));
  ghosts.push(createGhost(600, 200, 3));
  ghosts.push(createGhost(800, 100, 3));
  return;
  }

  noStroke();
  fill('gray');
  for (let o of obstacles) rect(o.x, o.y, o.w, o.h, 10);

  if (gameState === "play") {
    smile.move(obstacles);
    let smilePos = smile.getPos();
    smile.displaySmile();

    for (let g of ghosts) {
      g.moveToward(smilePos.x, smilePos.y, obstacles);
      g.displayGhost();

      let gPos = g.getPos();
      let d = dist(smilePos.x, smilePos.y, gPos.x, gPos.y);
      if (d < 70) gameState = "gameover";
    }

  } else if (gameState === "gameover") {
    fill('red');
    text("GAME OVER!", width / 2, height / 2);
    textSize(32);
    fill('white');
    text("Press SPACE to restart", width / 2, height / 2 + 60);
  }
}

function keyPressed() {
  if (gameState === "start" && key === ' ') {
    gameState = "play"; // start the game
  } else if (gameState === "gameover" && key === ' ') {
    gameState = "play"; // restart
    smile.x = 0;
    smile.y = 0;
    ghosts = [
      createGhost(250, 250, 1.5),
      createGhost(500, 50, 2),
      createGhost(800, 400, 3),
      createGhost(600, 200, 3),
      createGhost(300, 100, 3)
    ];
  }
}
