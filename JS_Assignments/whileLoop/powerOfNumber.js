function powerOfNumber(n, pow) {
    let result = 1;
    let i = 1;

    while (i <= pow) {
        result = result * n;   
        i++;                   
    }

    console.log(n + " ^ " + pow + " = " + result);
}

powerOfNumber(2, 3);
powerOfNumber(5, 4);