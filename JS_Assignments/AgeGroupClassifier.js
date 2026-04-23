const readline = require("readline");
const r1= readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
r1.question("enter the age",function(Age){
    Age =Number(Age);
    if(Age<=12)
    {
        console.log("child");
    }
    else if (Age>13 && Age<19)
    {
        console.log("Teen")
    }
    else if (Age >20)
    {
            console.log("Adult");
            r1.close();
        }
    });