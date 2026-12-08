function setup() {
    createCanvas(800, 800);
   
}

function draw() {
    background(0);

    fill(0, 150, 255);
    textSize(20);

    for (let y = 30; y < 800; y += 40) {

        for (let x = 10; x < 800; x += 230) {

            text("FEAR WILL PREVAIL", x, y);
        }
    }

   
}