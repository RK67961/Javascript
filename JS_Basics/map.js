numbers=[1,2,3,4,5];
const numbers1= numbers.map(n=>n*n)
console.log(numbers1)

const factorial = numbers.map(n => {
    let result = 1;

    for (let i = n; i >= 1; i--) {
        result = result * i;
    }

    return result;
});

console.log(factorial);