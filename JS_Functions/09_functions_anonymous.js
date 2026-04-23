(function(name){
    console.log("hello "  + name + " from IIFE");
})("Sachin");

//IIFE with return value

const message =(function(name){
return "Hello" +name + " from IIFE";
})("vIRAT");
console.log(message);
console.log(typeof message);