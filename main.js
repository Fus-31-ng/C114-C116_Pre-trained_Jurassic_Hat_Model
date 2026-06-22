noseX = 0;
noseY = 0;

function preload() {
    dino_hat = loadImage('https://i.postimg.cc/sXKq5HXT/Jurassic-Hat.png')
}

function setup() {
    canvas = createCanvas(500, 500)
    canvas.center();
    video = createCapture(VIDEO);
    video.size(500, 500);
    video.hide();

    poseNet = ml5.poseNet(video, modelLoaded);
    poseNet.on('pose', gotPoses);
}

function modelLoaded() {
    console.log('PoseNet Is Initialized');
}

function gotPoses(results) 
{
    if(results.length > 0)
    {
        console.log(results);
        noseX = results[0].pose.nose.x - 80;
        noseY = results[0].pose.nose.y - 200;
        console.log("nose x = " + results[0].pose.nose.x);
        console.log("nose y = " + results[0].pose.nose.y);
    }
}

function draw() {
    image(video, 0, 0, 500, 500);
    image(dino_hat, noseX, noseY, 180, 190);
}

function take_snapshot() {
    save('myFilterImage.png');
}