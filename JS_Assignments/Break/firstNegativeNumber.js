function findFirstNegative(arr) {
    let found = false;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            console.log("First negative number: " + arr[i]);
            console.log("Found at position: " + i);
            found = true;
            break;
        }
    }

    if (!found) {
        console.log("No negative number found");
    }
}

findFirstNegative([3, 5, -2, 8, -4]);