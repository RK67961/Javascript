const greet1 = () => {
    console.log("hello, From Arrow function");
}
greet1();

const greetuser1 = (userName)=> {
    console.log("hello good morning " + userName + "from Arrow functiom");
}
greetuser1("reshma");
//Arrow function with one parameter without paranthesis 
const greetUser2 = userName1 =>{
    console.log("Hello " + userName1 + " from arrow fucntion");
}
greetUser2("test");

//Arrow function with parameters and implicit return

const greetuser3= userName=> "Hello, Good Morning" +userName;
    console.log(greetuser3("Rohit"));   

//Arrow function with no curly braces and no return keyword
const greetUser4 = userName => console.log("Hello, Good Momorning" +greetUser4);
    greetUser4("Dhoni");

// Arrow function with multiple parameters
const add =(a,b) => a+b;
console.log("sum is", add(10,20));
//Arrow function with multiple parameters and multiple statement
const multiply =(a,b)=> {
    const product = a*b;
    return product;
}
console.log("product is ", multiply(5,4));
