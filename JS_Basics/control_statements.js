const age = 25;
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}
const score = 85;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
}   else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}   
const day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the work week.");
    break;  
    case "Tuesday":
    console.log("Second day of the work week.");
    break;  
    case "Wednesday":
    console.log("Midweek.");
    break;
    case "Thursday":
    console.log("Almost the weekend.");
    break;  
    case "Friday":
    console.log("Last day of the work week.");
    break;
    case "Saturday":
    case "Sunday":
    console.log("It's the weekend!");
    break;
  default:
    console.log("Invalid day.");
}
let count = 0;
while (count < 5) {
  console.log(`Count: ${count}`);
  count++;
}   
for (let i = 0; i < 5; i++) {
  console.log(`Iteration: ${i}`);
}   
const numbers = [1, 2, 3, 4, 5];
for (const number of numbers) {
  console.log(`Number: ${number}`);
}
const fruits = ['apple','banana','mango','grapes']
for (let index in fruits){
    console.log(index,fruits[index]);
}
const person={playername:"Sachin", age:48,country:"India"};
for (let value of Object.values(person))
{
    console.log(value);
}
