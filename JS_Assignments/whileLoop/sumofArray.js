function sumOfArray(array) {
    let sum = 0;
    let i = 0;

    while (i < array.length) {
        sum = sum + array[i];  
        i++;                    
    }

    console.log("Sum of array: " + sum);
}

sumOfArray([10, 20, 30]);   