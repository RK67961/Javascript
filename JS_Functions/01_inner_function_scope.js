function outer()
{
    let outerVar= "I am from outer function";
    console.log(outerVar);
function inner()
{
    let innerVar="I am form inner function";
    console.log(innerVar);
}
inner();
}
outer();
