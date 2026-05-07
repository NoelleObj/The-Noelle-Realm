class bgStar{
  constructor(x, y, z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.size = random(0, 1);
    this.scroll = 0;
  }

  update(){
    fill(255);
    noStroke();
    circle(this.x, this.y-(this.scroll*this.z+0.1), this.size*(this.z*2+1)*random(0.25,1));
  }
}
