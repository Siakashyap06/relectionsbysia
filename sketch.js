/* Reflections by Sia — Neon Pixel Robot Maze (GREEN–CYAN)
   - Better pixel robot icon
   - Neon maze between About and buttons
   - Move one cell at a time with arrow keys to reach EXIT
   - Buttons centered below maze
   - Title includes instructions
*/

const WIX_URL      = "https://siakashyap06.wixsite.com/reflectionsbysia";
const LINKEDIN_URL = "https://www.linkedin.com/in/sia-kashyap-919708320";
const PHOTO_URL    = "https://siakashyap06.github.io/Photoboothstrip/";

let robot;          // player
let icons = [];     // 4 neon buttons
let sparks = [];    // ambient pixels

// ------- Maze (0 empty, 1 wall, 2 exit) -------
// 18 cols x 9 rows — a compact, solvable path
const MAZE = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,1,0,1,0,0,0,1,0,0,0,0,1,2,1],
  [1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,1],
  [1,1,1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,1],
  [1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];
// Player start:
const START = { c:1, r:1 };

let cellSize, mazeCols, mazeRows, mazeX, mazeY; // computed layout
let exitCell = { c:16, r:1 };
let won = false;

function setup(){
  createCanvas(windowWidth, windowHeight);
  textFont('Press Start 2P');

  // ambient sparks
  for (let i = 0; i < 90; i++) sparks.push(new Spark());

  // compute maze layout
  mazeRows = MAZE.length;
  mazeCols = MAZE[0].length;
  layoutMaze();

  // robot (grid-based)
  robot = new Robot(START.c, START.r);

  // buttons (one row; centered; a bit below the maze)
  layoutButtons();

  createTitle();
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  layoutMaze();
  layoutButtons();
}

function draw(){
  background(0);

  // faint neon grid backdrop
  drawGrid();

  // ambient pixels
  for (let s of sparks){ s.update(); s.display(); }

  // maze playfield
  drawMaze();

  // robot
  robot.display();

  // winner banner
  if (won) drawWin();

  // buttons
  let hovering = false;
  for (let ic of icons){
    ic.update();
    ic.display();
    if (ic.isHover(mouseX, mouseY)) hovering = true;
  }
  cursor(hovering ? 'pointer' : 'default');
}

/* ---------------- Title (with instructions) ---------------- */
function createTitle(){
  const el = document.createElement("div");
  el.id = "title";
  el.innerHTML = `
    REFLECTIONS BY SIA
    <span class="hint">🤖 Use ⬅️⬆️⬇️➡️ to move the robot through the maze. Reach the EXIT!</span>
  `;
  document.body.appendChild(el);
}

/* ---------------- Layout Helpers ---------------- */
function layoutMaze(){
  // Maze sits between about (top ~27%) and buttons area
  const maxMazeHeight = height * 0.26; // compact belt
  const maxMazeWidth  = width * 0.88;
  cellSize = Math.floor(Math.min(maxMazeWidth / mazeCols, maxMazeHeight / mazeRows));
  const mazeW = cellSize * mazeCols;
  const mazeH = cellSize * mazeRows;

  mazeX = Math.floor((width - mazeW) / 2);
  mazeY = Math.floor(height * 0.36); // just below the about panel
}

function layoutButtons(){
  const labels = ["PORTFOLIO","RESUME","LINKEDIN","PHOTOBOOTH"];
  const links  = [ WIX_URL, "Resume.pdf", LINKEDIN_URL, PHOTO_URL ];

  const rowY = Math.floor(height * 0.67);  // below maze
  const gap  = Math.max(180, width / 5);
  let startX = width/2 - (gap * 1.5);

  icons = [];
  for (let i = 0; i < labels.length; i++){
    const x = startX + i * gap;
    icons.push(new Icon(i, labels[i], links[i], x, rowY));
  }
}

/* ---------------- Maze / Robot ---------------- */
function drawMaze(){
  // outer frame glow
  push();
  noFill();
  stroke(0,255,200,60);
  strokeWeight(4);
  rect(mazeX - 6, mazeY - 6, cellSize*mazeCols + 12, cellSize*mazeRows + 12, 8);
  pop();

  // cells
  for (let r = 0; r < mazeRows; r++){
    for (let c = 0; c < mazeCols; c++){
      const val = MAZE[r][c];
      const x = mazeX + c * cellSize;
      const y = mazeY + r * cellSize;

      if (val === 1){
        // wall
        fill(0, 255, 200, 30);
        stroke(0, 255, 200, 160);
        strokeWeight(2);
        rect(x, y, cellSize, cellSize);
        // inner glow
        noStroke(); fill(0,255,200,12);
        rect(x+3, y+3, cellSize-6, cellSize-6, 4);
      } else if (val === 2){
        // exit
        noStroke();
        fill(0,255,200, 40);
        rect(x, y, cellSize, cellSize);
        stroke(0,255,200);
        strokeWeight(2);
        noFill();
        rect(x+2, y+2, cellSize-4, cellSize-4, 4);
        noStroke();
        fill(0,255,200, 220);
        textSize(Math.max(10, cellSize*0.28));
        textAlign(CENTER, CENTER);
        text("EXIT", x + cellSize/2, y + cellSize/2);
      } else {
        // empty floor (subtle)
        noStroke();
        fill(0, 255, 200, 6);
        rect(x, y, cellSize, cellSize);
      }
    }
  }
}

class Robot{
  constructor(c, r){
    this.c = c;
    this.r = r;
  }
  // pixel position
  get x(){ return mazeX + this.c * cellSize + cellSize/2; }
  get y(){ return mazeY + this.r * cellSize + cellSize/2; }

  tryMove(dc, dr){
    if (won) return;
    const nc = this.c + dc;
    const nr = this.r + dr;
    if (nc < 0 || nr < 0 || nc >= mazeCols || nr >= mazeRows) return;
    if (MAZE[nr][nc] === 1) return; // wall
    this.c = nc; this.r = nr;
    if (MAZE[nr][nc] === 2) won = true;
  }

  display(){
    // improved pixel robot
    push();
    translate(this.x, this.y);
    rectMode(CENTER);

    // glow base
    noStroke();
    fill(0,255,200,60);
    rect(0, 6, cellSize*0.9, cellSize*0.18, 4);

    // body
    stroke(0,255,200);
    strokeWeight(2);
    fill(0,255,200,30);
    rect(0, 0, cellSize*0.8, cellSize*0.8, 6);

    // screen (face)
    noStroke();
    fill(0);
    rect(0, -cellSize*0.08, cellSize*0.5, cellSize*0.28, 3);

    // eyes (pixels)
    fill(0,255,200);
    rect(-cellSize*0.12, -cellSize*0.08, cellSize*0.08, cellSize*0.08);
    rect( cellSize*0.12, -cellSize*0.08, cellSize*0.08, cellSize*0.08);

    // mouth line
    rect(0, cellSize*0.08, cellSize*0.22, cellSize*0.05);

    // antenna
    rect(0, -cellSize*0.5, cellSize*0.06, cellSize*0.2);
    fill(0,255,200,180);
    rect(0, -cellSize*0.66, cellSize*0.12, cellSize*0.08, 2);

    // arms
    fill(0,255,200,60);
    rect(-cellSize*0.5, 0, cellSize*0.12, cellSize*0.3, 2);
    rect( cellSize*0.5, 0, cellSize*0.12, cellSize*0.3, 2);

    pop();
  }
}

// move one cell at a time with arrow keys
function keyPressed(){
  if (keyCode === LEFT_ARROW)  robot.tryMove(-1, 0);
  if (keyCode === RIGHT_ARROW) robot.tryMove( 1, 0);
  if (keyCode === UP_ARROW)    robot.tryMove( 0,-1);
  if (keyCode === DOWN_ARROW)  robot.tryMove( 0, 1);
}

function drawWin(){
  push();
  textAlign(CENTER, CENTER);
  textSize(Math.max(14, cellSize*0.35));
  fill(0,255,200, 220);
  text("MAZE CLEARED!", width/2, mazeY + cellSize*mazeRows + cellSize*0.8);
  pop();
}

/* ---------------- Buttons (neon) ---------------- */
class Icon{
  constructor(index, label, link, x, y){
    this.index=index; this.label=label; this.link=link;
    this.x=x; this.y=y;
    this.w=200; this.h=54;
    this.glow=80;
  }
  isHover(mx,my){ return (abs(mx-this.x)<=this.w/2) && (abs(my-this.y)<=this.h/2); }
  update(){
    const hover=this.isHover(mouseX,mouseY);
    this.glow = lerp(this.glow, hover?255:80, 0.2);
  }
  display(){
    // neon outer glow
    noStroke(); fill(0,255,200, this.glow*0.25);
    rectMode(CENTER);
    rect(this.x, this.y, this.w+26, this.h+26, 8);

    // double frame
    stroke(0,255,200, this.glow); strokeWeight(3); noFill();
    rect(this.x, this.y, this.w, this.h, 6);
    rect(this.x, this.y, this.w-14, this.h-14, 4);

    // label
    noStroke(); fill(0,255,200, this.glow);
    textAlign(CENTER, CENTER); textSize(14);
    text(this.label, this.x, this.y-1);
  }
}
function mousePressed(){
  for (let ic of icons){
    if (ic.isHover(mouseX, mouseY)){
      if (ic.link.endsWith(".pdf")) window.open(ic.link, "_blank");
      else window.open(ic.link, "_blank", "noopener,noreferrer");
      break;
    }
  }
}

/* ---------------- Ambient Grid + Sparks ---------------- */
function drawGrid(){
  stroke(0, 255, 200, 40);
  for (let x = 0; x < width; x += 40) line(x, 0, x, height);
  for (let y = 0; y < height; y += 40) line(0, y, width, y);
}
class Spark{
  constructor(){ this.reset(); }
  reset(){ this.x=random(width); this.y=random(height); this.alpha=random(60,200); this.speed=random(0.3,1.2); }
  update(){ this.y-=this.speed; if (this.y<0){ this.y=height; this.x=random(width); } }
  display(){ stroke(0,255,200, this.alpha); point(this.x, this.y); }
}
