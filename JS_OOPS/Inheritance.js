// Base class or parent class or super class
class BaseTest {
  constructor(name) {
    this.name = name;
  }
 
  start() {
    console.log(`Starting test: ${this.name}`);
  }
}
// Derived class or child class or sub class
class LoginTest extends BaseTest {
  validateLogin() {
    console.log("Validating login functionality...");
  }
}

// Usage
const test = new LoginTest("Login Test");
test.start();         // Inherited from BaseTest
test.validateLogin(); // Defined in LoginTest

 
// Challenge:
// Create a Vehicle class with a method move() that logs "Vehicle is moving".
// Create a Airplane class that extends Vehicle and overrides the move() method to log "Airplane is flying".
class Vehicle{
  move(){
    console.log("Vehicle is moving");
  }

  stop()
  {
    console.log("vehicle stopped");
  }
}
class Aeroplane extends Vehicle{
move(){
    console.log("Aeroplane is moving");
}
}

const a= new Aeroplane();
a.move();
a.stop();