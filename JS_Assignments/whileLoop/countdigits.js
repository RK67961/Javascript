function countDigits(n) {
    if (n === 0) {
        console.log("Number of digits: 1");
        return;
    }

    let count = 0;

    while (n > 0) {
        n = Math.floor(n / 10); 
        count++;                  
    }

    console.log("Number of digits: " + count);
}

countDigits(12345);  
countDigits(4567);   
countDigits(9);      
countDigits(0);      