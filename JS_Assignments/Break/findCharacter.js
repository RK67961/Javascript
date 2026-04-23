function findCharacter(str) {
    let found = false;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "a") {
            console.log("Found 'a' at position: " + i);
            found = true;
            break;             
        }
    }

    if (!found) {
        console.log("Not found");
    }
}

findCharacter("Hiran"); 