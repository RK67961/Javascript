function sum(a,b)
{
    return a+b;
}
sum(5.10);

function total_price(a,b,...rest)
{
    let total=a+b;
    for(let price of rest)
    {
        total+=price;
    }
    return total

}
console.log(total_price(5,10,100,200,300));