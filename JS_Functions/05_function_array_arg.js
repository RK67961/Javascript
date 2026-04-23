function max_arr(arr){
    let max = arr[0];
    for (let i=1; i < arr.length;i++)
    {
        if (arr[i]>max)
        max= arr[i];
    }
    return max;
}
arr=[3,5,7,2,8,1,4];
console.log("Max:",max_arr(arr));
console.log("max:",max_arr([100,200,300,700,500]));