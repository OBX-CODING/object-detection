async function detectObjects() {
    const predictions = await model.detect(video);
    output.innerHTML = "Objects detected: <br>";
  
    // Clear previous canvas drawings
    canvas.clear();
  
    predictions.forEach(prediction => {
      // Draw bounding box and label
      output.innerHTML += `${prediction.class} - ${Math.round(prediction.score * 100)}%<br>`;
      
      const { x, y, width, height } = prediction.bbox;
      
      // Draw bounding box on the canvas
      canvas.drawBoundingBox(x, y, width, height);
    });
  
    // Call detectObjects repeatedly to continue detecting
    requestAnimationFrame(detectObjects);
  }
  
  // Canvas to draw bounding boxes
  const canvas = faceapi.createCanvasFromMedia(video);
  document.body.append(canvas);
  const filteredPredictions = predictions.filter(prediction => prediction.class === 'person');
  predictions.forEach(prediction => {
    if (prediction.score > 0.7) { // Only show objects with high confidence
      output.innerHTML += `${prediction.class} - ${Math.round(prediction.score * 100)}%<br>`;
    }
  });
// Create a canvas element to draw the bounding boxes
const canvasElement = document.createElement('canvas');
document.body.appendChild(canvasElement);
const ctx = canvasElement.getContext('2d');

// Adjust canvas size to match the video
canvasElement.width = video.width;
canvasElement.height = video.height;

// Function to draw bounding box around detected objects
function drawBoundingBox(x, y, width, height) {
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'red';
  ctx.fillStyle = 'red';
  ctx.stroke();
}
output.innerHTML = "Detected Objects: <br>";
predictions.forEach(prediction => {
  output.innerHTML += `${prediction.class} - ${Math.round(prediction.score * 100)}%<br>`;
});
    