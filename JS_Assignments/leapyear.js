function leapyear(year){
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))
        console.log("it is leap year");
    else
        console.log("not a leap year");
}

leapyear(1900)