let stars = [];
let scroll = 0;
let height = 4000;
function setup() {

  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(0, 0, 0, 255);

  for(let i = 0; i < height*0.4; i++){
    stars.push(new bgStar(random(0, width), random(0, height), random(0, 1)));
  }


}

function draw() {
  background(0, 0, 0, 70);
  scroll = window.scrollY * 0.5;
  for (let i = stars.length - 1; i >= 0; i--) {
    let star = stars[i];
    star.update();
    star.scroll = scroll;
  }

}
