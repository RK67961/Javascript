function sum(A,B) {
    return A+B;
}
function substract(A,B){
    return A-B;
}
function multiply(c,d){
    return c*d;
}
function division(e,f)
{
    return e/f;
}
 
function callingoperation(callback) {

   console.log(callback(100,10));

}
callingoperation(sum);
callingoperation(substract);
callingoperation(multiply);
callingoperation(division);
 