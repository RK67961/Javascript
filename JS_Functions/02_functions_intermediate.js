const player1={id:11,name :"virat",city:"Delhi"};
const player2={name:"Rohit",city :"Mumbai"};
// console.log("player1",player1);
// console.log("player2",player2);
const players=Object.assign({},player1,player2);
console.log(players);
const player3={country:"Inida",code:"blue"}
// const newteam=Object.assign({},player1,player3)
// console.log(newteam);
const newplayers ={...player1,...player3};
console.log("players",newplayers)
