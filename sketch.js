let sectionOcean, sectionOcean1; 

function setup() {
  createCanvas(800, 800);
  // Create two separate graphics buffers
  sectionOcean = createGraphics(width, 700);
  sectionOcean1 = createGraphics(width, 600);
  sectionOcean2 = createGraphics(width, 500);
  sectionSand = createGraphics(width, 300);
}

function draw() {
  background(129, 247, 255);

  // Set the sectionOcean noise level and scale.
  let noiseLevel = 20;
  let noiseScale = 0.006;
  
  // Set the oceanSection1 noise level and scale.
  let noiseLevel1 = 20;
  let noiseScale1 = 0.06;

  // Iterate from left to right.
  for (let x = 1; x < 800; x += 1) {
    // Scale the input coordinates.
    let nx = noiseScale * x;
    let nt = noiseScale * frameCount;

    // Compute the noise value.
    let y = noiseLevel * noise(nx, nt);
    
  
    // Draw the line.
    // stroke('magenta');
    // sectionOcean.line(3*x, 700, x, 3*y);
    
    // stroke('yellow');
    // sectionOcean.line(12*x, 700, x, 12*y);

    // stroke('green');
    // sectionOcean.line(4*x, 700, 12*x, 12*y);

    // Draw the line.
    sectionOcean.stroke('blue');
    sectionOcean.line(2*x, 800, 2*x, 2*y);

    // Scale the input coordinates.
    let nx1 = noiseScale1 * x;
    let nt1 = noiseScale1 * frameCount;

    // Compute the noise value.
    let y1 = noiseLevel1 * noise(nx1, nt1);

    // Draw the line.
    sectionOcean1.stroke('yellow');
    sectionOcean1.line(12*x, 800, 12*x, 12*y1);

    // Draw the line.
    sectionOcean1.stroke('red');
    sectionOcean1.line(8*x, 800, 8*x, 8*y1);

    // Draw the line.
    sectionOcean2.stroke('yellow');
    sectionOcean2.line(12*x, 800, 12*x, 12*y1);
    // sectionOcean2.stroke('green');
    // sectionOcean2.line(8*x, 800, 8*x, 8*y1);
    
  
    // Draw the line.
    sectionSand.stroke('magenta');
    sectionSand.line(4*x, 800, 4*x, 4*y1);

    // Draw the line.
    // SectionSand.stroke('magenta');
    // SectionSand.line(8*x, 800, 8*x, 8*y1);
    
    // stroke('yellow');
    // sectionOcean.line(12*x, 700, x, 12*y);

    // stroke('green');
    // sectionOcean.line(4*x, 700, 12*x, 12*y);
    

  }

    
    // display sectionOcean
    image(sectionOcean, 0, 100);
    image(sectionOcean1, 0, 120);
    image(sectionOcean2, 0, 340);

    // diaplay sectionSand
    image(sectionSand, 0, 600);

    // line(6*x, 0, 6*x, 6*y);
    // line(10*x, 0, 10*x, 10*y);

}