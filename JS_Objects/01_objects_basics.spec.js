const { count } = require("console");

const person = {
  name: "John",
  age: 30,
  city: "New York",
  tired: true,
};  
console.log(person);
const player = {
  name: "Alice",
  score: 100,
    level: 5,
    isActive: true,
    inventory: ["sword", "shield", "potion"],
    stats: {
      strength: 10, 
      agility: 8,
        intelligence: 7
    },
    greet: function() {
      console.log(`Hello, I am ${this.name}!`);
    }
};
console.log(player);
player.greet();