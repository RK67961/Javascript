const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function sumUntilZero() {
    let sum = 0;
    let count = 0;

    function askNumber() {
        rl.question("Enter a number (0 to stop): ", function(input) {
            let num = Number(input);

            if (num === 0) {
                console.log("Total numbers entered: " + count);
                console.log("Final sum: " + sum); 
                rl.close();
                return;
            }

            sum += num;              
            count++;
            console.log("Running sum: " + sum);
            askNumber();          
        });
    }

    askNumber();
}

sumUntilZero();