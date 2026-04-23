function findSmallestDivisor(n) {
    if (n < 2) {
        console.log("Please enter a number greater than 1!");
        return;
    }

    let divisor = -1;        

    for (let i = 2; i <= n; i++) {
        if (n % i === 0) {
            divisor = i;           
            break;                
        }
    }

    if (divisor === n) {
        console.log(n + " is a prime number! (no divisors other than itself)");
    } else {
        console.log("Smallest divisor of " + n + " is: " + divisor);
    }
}
findSmallestDivisor(12);