function showPlayer(player)
{
    console.log(" I am "+ player.name + ",from " +player.city);
}
player1={id: 10,name:"sachin", city: "Mumbai"};
showPlayer(player1);
showPlayer({id:11, name: "virat", city: "Delhi"});