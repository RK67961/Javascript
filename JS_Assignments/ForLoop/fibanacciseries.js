function fibonacci(n) {
    if (n <= 0) {
        console.log("Please enter a positive number");
        return;
    }

    let a = 0;
    let b = 1;

    console.log(a); 

    if (n === 1) return;  

    console.log(b); 

    for (let i = 3; i <= n; i++) {
        let next = a + b;
        console.log(next);
        a = b;
        b = next;
    }
}

fibonacci(8);