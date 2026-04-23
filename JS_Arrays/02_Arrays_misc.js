const players =["virat","saurav","Dravid","Sachin"];
console.log ("players:",players);

const oldplayers=["kapil","sunil","Dravid"];
console.log("oldplayers",oldplayers);
players.push("Dhoni");
console.log("players after after addition",players);
// players.push(oldplayers);
// console.log("players after pushing",players);
players.push(...oldplayers);
console.log("players after push",players);
