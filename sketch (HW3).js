/* Homework #3- Digtal Coin Flip
 *Nikki Piellusch
 *January 22, 2026
 *This code flips a coin for heads or tails
 */
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(198, 52, 201);
  fill(102, 84, 27); // color for coin
  circle(200, 200, 180); // coin 
  fill(255); //white for text
  text("H", 200, 200); // heads for one side
  textSize(36);
  let H= random ();
  let T=random ();
  mouseClicked (random(H,T));
 
  
  
   
 
}