const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function loginSystem() {
    const correctPassword = "secret";
    let attempts = 0;
    let loggedIn = false;

    function askPassword() {
        if (attempts >= 3) {
            if (!loggedIn) {
                console.log("Account locked! Too many failed attempts");
            }
            rl.close();
            return;
        }

        rl.question("Enter password (Attempt " + (attempts + 1) + "/3): ", function(input) {
            attempts++;

            if (input === correctPassword) {
                loggedIn = true;
                console.log("Login successful! Welcome!");
                rl.close();
            } else {
                let remaining = 3 - attempts;
                if (remaining > 0) {
                    console.log("Wrong password! " + remaining + " attempts left");
                }
                askPassword();
            }
        });
    }

    askPassword();
}

loginSystem();