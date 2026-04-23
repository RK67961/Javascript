const marks = [1, 2, 3, 4, 5];
// console.log(marks.length); // Output: 5
// console.log(marks[0]); // Output: 1
// console.log(marks[4]); // Output: 5
// const slicedMarks= marks.slice(1, 4); // Output: [2, 3, 4]  
// console.log(slicedMarks);
// marks.push(6);
// console.log(marks); // Output: [1, 2, 3, 4, 5, 6]
// marks.pop();
// console.log(marks); // Output: [1, 2, 3, 4, 5]
// marks.unshift(0);
// console.log(marks); // Output: [0, 1, 2, 3, 4, 5]
// marks.shift();
// console.log(marks); // Output: [1, 2, 3, 4, 5]
// marks.splice(2, 1); // Output: [3] (removes 1 element at index 2)
// console.log(marks); // Output: [1, 2, 4, 5]
marks.splice(2,2)
console.log(marks); // Output: [1, 2]
// marks.splice(2, 0, 3); // Output: [] (inserts 3 at index 2 without removing any element)
// console.log(marks); // Output: [1, 2, 3, 4, 5]
// const indexOfFour = marks.indexOf(4);
// console.log(indexOfFour); // Output: 3
// const includesTwo = marks.includes(2);
// console.log(includesTwo); // Output: true
// const joinedMarks = marks.join(", ");
// console.log(joinedMarks); // Output: "1, 2, 3, 4, 5"
// const reversedMarks = marks.reverse();
// console.log(reversedMarks); // Output: [5, 4, 3, 2, 1]
// const sortedMarks = marks.sort((a, b) => a - b);
// console.log(sortedMarks); // Output: [1, 2, 3, 4, 5]
// const concatenatedMarks = marks.concat([6, 7, 8]);
// console.log(concatenatedMarks); // Output: [1, 2, 3, 4, 5, 6, 7, 8]
// const mappedMarks = marks.map(mark => mark * 2);
// console.log(mappedMarks); // Output: [2, 4, 6, 8, 10]
// const filteredMarks = marks.filter(mark => mark > 3);
// console.log(filteredMarks); // Output: [4, 5]
// const reducedMarks = marks.reduce((acc, mark) => acc + mark, 0);
// console.log(reducedMarks); // Output: 15
