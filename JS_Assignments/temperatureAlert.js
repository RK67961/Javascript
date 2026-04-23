function tempartureAlert(temp)
{
    if(temp>30)
    {
        console.log("too hot");
    }
    
    else if(temp>20 && temp<30)
    {
        console.log("comfortable")
    }

    else
    {
        console.log("too cold");
    }
}
tempartureAlert(50)

