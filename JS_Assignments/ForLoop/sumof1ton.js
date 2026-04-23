function sumof1ton() {
    let sum = 0;
    for (let i = 1; i <= n; i++) {  
        sum += i;
    }
    console.log("The sum of numbers from 1 to " + n + " is: " + sum);
}   
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 
rl.question("Enter a number: ", function(num) {
  n = Number(num);
    sumof1ton();
    rl.close();
});