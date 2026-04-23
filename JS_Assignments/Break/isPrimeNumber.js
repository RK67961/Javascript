function isPrimeNumber(n) {
    if (n < 2) {
        console.log(n + " is not prime");
        return;
    }

    let isPrime = true;    

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            isPrime = false;  
            break;             
        }
    }

    if (isPrime) {
        console.log(n + " is a prime number");
    } else {
        console.log(n + " is NOT a prime number");
    }
}

isPrimeNumber(6);