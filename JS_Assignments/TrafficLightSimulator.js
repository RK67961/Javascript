function trafficLight(color) {
  if (color === "red") {
    console.log("Stop");
  } else if (color === "yellow") {
    console.log("Wait");
  } else if (color === "green") {
    console.log("Go");
  } else {
    console.log("Invalid color");
  }
}
trafficLight("red");  
trafficLight("yellow"); 
trafficLight("green"); 