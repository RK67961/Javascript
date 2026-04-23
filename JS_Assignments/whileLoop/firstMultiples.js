function findFirstMultiple(n) {
   
    let multiple = n;   

    while (multiple <= 100) {
        multiple = multiple + n;   
    }

    console.log("Smallest multiple of " + n + " greater than 100 is: " + multiple);
}

findFirstMultiple(7); 