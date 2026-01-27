class Ground{

    constructor(){
        var ground_options={
            isStatic : true
          }
        
          this.ground = Bodies.rectangle(450,390,900,20,ground_options)
          World.add(world,this.ground);
    }
    display(){
        noStroke();
        fill(188,67,67);
        rectMode(CENTER);
        rect(this.ground.position.x,this.ground.position.y,900,20);
    }
}# 1b81fb2a1fc5408cba8ba4e8819f2f2b
# a8a5c4669e1b4acbbd5dd0107c2949f3
# ec3568f79c6043abb47ce5fc4da9ffc0
