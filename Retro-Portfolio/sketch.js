/* Reflections by Sia — Sunny Sky World (Bio under title + 4 buttons in one row)
   Buttons (clouds): Portfolio (Wix) • Resume (PDF modal) • LinkedIn (new tab) • Photobooth (new tab)
*/

const WIX_URL = "https://siakashyap06.wixsite.com/reflectionsbysia";
const LINKEDIN_URL = "https://www.linkedin.com/in/sia-kashyap-919708320";
const PHOTO_URL = "https://siakashyap06.github.io/Photoboothstrip/";

// ---------- CLOUDS ----------
let clouds = [];
class Cloud {
  constructor(){ this.reset(true); }
  reset(start=false){
    this.y = random(height*0.05, height*0.55);
    this.x = start ? random(width) : -random(100,400);
    this.speed = random(0.2, 0.6);
    this.scale = random(0.6, 1.3);
    this.puffs = [];
    for(let i=0;i<5;i++) this.puffs.push({x:random(-60,60), y:random(-20,20), r:random(26,40)});
  }
  update(){ this.x += this.speed; if (this.x - 120 > width) this.reset(false); }
  draw(){
    push(); translate(this.x, this.y); scale(this.scale);
    noStroke(); fill(255,240);
    for (const p of this.puffs) ellipse(p.x, p.y, p.r*2, p.r*2);
    noFill(); stroke(232,241,255,220); strokeWeight(3);
    for (const p of this.puffs) ellipse(p.x, p.y, p.r*2, p.r*2);
    pop();
  }
}

// ---------- FLOWERS ----------
let flowers = [];
class Flower {
  constructor(x,y,hue){
    this.x=x; this.y=y; this.hue=hue; this.bloom=0;
    this.petals=floor(random(5,8)); this.rot=random(TAU); this.rotSpd=random(-0.008,0.008);
    this.stemH=random(60,120); this.r=random(16,36);
  }
  update(){ if(this.bloom<1) this.bloom = min(1, this.bloom+0.008); this.rot+=this.rotSpd; }
  headPos(){ return createVector(this.x, this.y - this.stemH * this.bloom); }
  draw(){
    stroke(50,160,80); strokeWeight(4);
    line(this.x,this.y, this.x, this.y - this.stemH*this.bloom);
    const h=this.headPos();
    push(); translate(h.x,h.y); scale(this.bloom); rotate(this.rot);
    colorMode(HSB,360,100,100,255); noStroke();
    for(let i=0;i<this.petals;i++){
      const ang=(TAU/this.petals)*i; push(); rotate(ang);
      for(let d=this.r; d>2; d-=2.2){
        fill((this.hue+map(d,2,this.r,0,20))%360, 90, map(d,2,this.r,100,70), 230);
        ellipse(d*0.45, 0, d*0.9, d*0.52);
      } pop();
    }
    fill((this.hue+180)%360,55,100,240); circle(0,0,this.r*0.7);
    pop(); colorMode(RGB,255);
  }
}

// ---------- SWARM BEES ----------
let swarm = [];
class SwarmBee {
  constructor(){
    this.pos=createVector(random(width), random(height*0.1, height*0.7));
    this.vel=p5.Vector.random2D().mult(random(1.2,2.0));
    this.size=random(10,16); this.flap=random(TAU);
    this.pickAnchor();
  }
  pickAnchor(){
    const f=random(flowers); const j=p5.Vector.random2D().mult(random(6,16));
    this.anchor=f.headPos().copy().add(j);
  }
  update(){
    const d=p5.Vector.sub(this.anchor, this.pos).limit(2.0);
    this.vel.lerp(d, 0.03); this.pos.add(this.vel); this.flap += 0.25;
    if (p5.Vector.dist(this.pos, this.anchor) < 10) this.pickAnchor();
  }
  draw(){ drawBee(this.pos.x, this.pos.y, this.size, this.flap); }
}

// ---------- AVATAR BEE ----------
let ax, ay, aSize=28, aSpeed=3.2, bobT=0;

// ---------- CLOUD BUTTONS (4 in a single row) ----------
let buttons = [];
class CloudButton {
  constructor(label, action){
    this.label=label; this.action=action;
    this.cx=0; this.cy=0; this.w=260; this.h=86;
    this.puffs=this.makePuffs();
  }
  setCenter(x,y){ this.cx=x; this.cy=y; }
  makePuffs(){ const p=[]; for(let i=0;i<6;i++) p.push({x:random(-this.w*0.35,this.w*0.35), y:random(-this.h*0.25,this.h*0.25), r:random(26,40)}); return p; }
  contains(mx,my){ return abs(mx-this.cx)<this.w*0.48 && abs(my-this.cy)<this.h*0.48; }
  draw(){
    push(); translate(this.cx, this.cy);
    noStroke(); fill(255,235);
    rect(-this.w*0.4, -this.h*0.32, this.w*0.8, this.h*0.64, 40);
    for(const p of this.puffs) ellipse(p.x,p.y,p.r*2,p.r*2);
    noFill(); stroke(26,26,26,220); strokeWeight(3);
    rect(-this.w*0.4, -this.h*0.32, this.w*0.8, this.h*0.64, 40);
    for(const p of this.puffs) ellipse(p.x,p.y,p.r*2,p.r*2);
    drawOutlinedText(this.label, 0, 2, 32);
    pop();
  }
}

// ---------- TEXT ----------
function drawOutlinedText(txt,x,y,size){
  push(); textAlign(CENTER,CENTER); textFont('Cinzel Decorative'); textSize(size);
  // soft sun glow
  noStroke(); fill(255,213,106,90); text(txt, x, y-1);
  // white outline + black fill for crisp legibility
  stroke(255); strokeWeight(6); fill(0); text(txt, x, y);
  noStroke(); fill(0); text(txt, x, y);
  pop();
}

// Paragraph under the title (readable block with soft white panel)
const BIO_TEXT = "Hi I am Sia Kashyap a Design and Technology student at Parsons School of Design, with a keen interest in UI/UX and immersive, interactive design. Skilled in design softwares, creative problem-solving, and cross-disciplinary collaboration. Eager to create innovative digital experiences that blend functionality, interactivity, and user-centered design.";

function drawBio(){
  const panelW = min(width*0.78, 900);
  const panelH = min(height*0.22, 220);
  const x = width/2 - panelW/2;
  const y = height*0.24;

  // translucent panel for contrast
  noStroke(); fill(255, 230);
  rect(x, y, panelW, panelH, 18);

  // text
  fill(17); textAlign(CENTER, TOP);
  textFont('Inter'); textSize(min(18, height*0.022)); textLeading(24);
  const pad = 18;
  text(BIO_TEXT, x+pad, y+pad, panelW - pad*2, panelH - pad*2);
}

// ---------- DRAW BEE ----------
function drawBee(x,y,s,flapPhase=0){
  push(); translate(x,y); noStroke();
  const flap = sin(frameCount*0.4 + flapPhase)*s*0.12;
  fill(255,235); ellipse(-s*0.15,-s*0.5, s*0.9+flap, s*0.5);
  ellipse(+s*0.25,-s*0.55, s*0.9-flap, s*0.5);
  fill(255,214,0); ellipse(0,0, s*1.9, s*1.2);
  fill(26);
  rect(-s*0.6,-s*0.4, s*0.25, s*0.8, 6);
  rect(-s*0.2,-s*0.4, s*0.25, s*0.8, 6);
  rect( s*0.2,-s*0.4, s*0.25, s*0.8, 6);
  fill(26); ellipse(-s*1.0,-s*0.1, s*0.8, s*0.8);
  fill(255); ellipse(-s*1.1,-s*0.15, s*0.25, s*0.25);
  fill(30); ellipse(-s*1.13,-s*0.15, s*0.11, s*0.11);
  pop();
}

// ---------- SETUP ----------
let buttonsAlpha=0, showButtons=false;
function setup(){
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER); noSmooth();

  for(let i=0;i<10;i++) clouds.push(new Cloud());

  const ground=height*0.85;
  for(let i=0;i<10;i++)
    flowers.push(new Flower(map(i,0,9, width*0.08, width*0.92), ground, random([0,25,45,160,195,270,305])));

  for(let i=0;i<16;i++) swarm.push(new SwarmBee());

  ax = width*0.15; ay = height*0.6;

  // Four buttons in a single centered row
  buttons = [
    new CloudButton("Portfolio",  ()=> window.open(WIX_URL, "_blank", "noopener,noreferrer")),
    new CloudButton("Resume",     ()=> openPage("Resume", `<embed src="Resume.pdf" type="application/pdf">`)),
    new CloudButton("LinkedIn",   ()=> window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer")),
    new CloudButton("Photobooth", ()=> window.open(PHOTO_URL, "_blank", "noopener,noreferrer")),
  ];
  layoutButtons();
}

function windowResized(){ resizeCanvas(windowWidth, windowHeight); layoutButtons(); }

function layoutButtons(){
  // one row of 4 buttons centered across the page
  const rowY = height*0.52;
  const gapX = min(220, width*0.20);
  const totalWidth = gapX * 3;     // spacing across 4 positions
  const startX = width/2 - totalWidth/2; // center the 4 positions

  // Center points for 4 buttons
  buttons[0].setCenter(startX,            rowY); // Portfolio
  buttons[1].setCenter(startX + gapX,     rowY); // Resume
  buttons[2].setCenter(startX + gapX*2,   rowY); // LinkedIn
  buttons[3].setCenter(startX + gapX*3,   rowY); // Photobooth
}

// ---------- DRAW ----------
function draw(){
  drawSky();
  for(const c of clouds){ c.update(); c.draw(); }
  for(const f of flowers){ f.update(); f.draw(); }
  for(const b of swarm){ b.update(); b.draw(); }

  // Title
  drawOutlinedText("Welcome to", width/2, height*0.10, min(width,height)*0.05);
  drawOutlinedText("Reflections by Sia", width/2, height*0.18, min(width,height)*0.09);

  // Bio paragraph
  drawBio();

  // Buttons
  if (frameCount > 60*0.9 && buttonsAlpha < 255){
    buttonsAlpha = min(255, buttonsAlpha + 12);
    if (buttonsAlpha >= 30) showButtons = true;
  }
  if (showButtons){
    push(); tint(255, buttonsAlpha);
    for (const b of buttons) b.draw();
    pop();
    const hovering = buttons.some(b=> b.contains(mouseX, mouseY));
    cursor(hovering ? 'pointer' : 'default');
  }

  drawAvatar();
}

// ---------- SKY + SUN + GRASS ----------
function drawSky(){
  const t = millis()*0.0002;
  const top=color(143,211,255), bot=color(232,247,255);
  for(let y=0;y<height;y++){
    const amt=(y/height + t) % 1.0;
    stroke(lerpColor(top, bot, amt));
    line(0,y,width,y);
  }
  // smaller sun with gentle glow
  noStroke();
  const sunR = min(width, height) * 0.25;
  fill(255,213,106,120); circle(width*0.85, height*0.12, sunR);
  fill(255,213,106,60);  circle(width*0.85, height*0.12, sunR*1.5);

  // rolling green grass
  const grassY = height*0.85;
  noStroke();
  for(let x=0; x<width; x+=1){
    const gcol = color(60+noise(x*0.005)*40, 180+noise(x*0.01)*50, 80+noise(x*0.02)*40);
    stroke(gcol); line(x, grassY, x, height);
  }
  noStroke(); fill(40,160,70,80);
  beginShape();
  for (let x=0; x<=width; x+=10){
    const y = grassY - noise(x*0.002, millis()*0.0002) * 20;
    vertex(x,y);
  }
  vertex(width,height); vertex(0,height);
  endShape(CLOSE);
}

// ---------- AVATAR ----------
function drawAvatar(){
  let vx=0, vy=0;
  if (keyIsDown(LEFT_ARROW))  vx -= aSpeed;
  if (keyIsDown(RIGHT_ARROW)) vx += aSpeed;
  if (keyIsDown(UP_ARROW))    vy -= aSpeed;
  if (keyIsDown(DOWN_ARROW))  vy += aSpeed;
  ax = constrain(ax + vx, 0, width);
  ay = constrain(ay + vy, 0, height);
  bobT += 0.12; const bob = sin(bobT) * 3;
  drawBee(ax, ay + bob, aSize);
}

// ---------- INPUT ----------
function mousePressed(){
  if (!showButtons) return;
  for (const b of buttons){
    if (b.contains(mouseX, mouseY)){ b.action(); return; }
  }
}

// ---------- MODALS ----------
function openPage(title, html){
  const modal = document.getElementById('modal');
  document.getElementById('modalTitle').textContent = title;
  const area = document.getElementById('embedArea'); area.innerHTML = html;
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden', 'false');
  document.getElementById('closeModal').onclick = closeModal;
}
function closeModal(){
  const modal = document.getElementById('modal');
  modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true');
  document.getElementById('embedArea').innerHTML = '';
}
