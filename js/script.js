let unit = 50;

let age = 19;

if (age <= 18) {
    console.log("you are not elegible for voting");
}
else {
    console.log("you are elegible for voting");
}

let agec = 59;

if (agec <= 12) {
    console.log("child")
}
else if (agec >=12 && agec <= 20) {
    console.log("Teenager");
}   
else if (agec >= 20 && agec <= 40)
{
    console.log("Adult");
}
else if(agec >= 40 && agec <=60 )
{
    console.log("Middle");
}
else
{
    console.log("Senior");
}



let p=10000;
let n = 7;
let r;
let i;


if(n>3)
{
    if(n<=5)
    {

        r = 3;
    }
    else
    {
        if(n<=8)
        {
            r=5;
        }
        else
        {
            if(n<=12)
            {
                r=12;
            }
            else
            {
                r=15;
            }
        }
    }
}
else{
    r=0;
} 
i = (p*r*n) / 100;
console.log("ans is : "+i);

let month = 11;

switch(month)
{
    case 1:
        console.log("winter");
        break;
    case 2:
        console.log("winter");
        break;
    case 3:
        console.log("winter");
        break;
    case 4:
        console.log("winter");
        break;
    case 5:
        console.log("summer");
        break;
    case 6:
        console.log("summer");
        break;
    case 7:
        console.log("summer");
        break;
    case 8:
        console.log("summer");
        break;
    case 9:
        console.log("monsoon");
        break;
    case 10:
        console.log("monsoon");
        break;
    case 11:
        console.log("monsoon");
        break;
    case 12:
        console.log("monsoon");
        break;
    default:
        console.log("enter valid choice");
        break;
}

if (unit<=50)
{
    unit = unit *1;
}
else if (unit >=50 && unit <=100)
{
    unit = unit *2;
}
else if (unit >=100 && unit <=150)
{
    unit = unit *3;
}
else
{
    unit = unit *4;
}
