let units = 275;
let amount = 0;

if (units <= 50) {
    amount = units * 1;
} 
else if (units <= 150) {
    amount = (50 * 1) + ((units - 50) * 2);
} 
else if (units <= 250) {
    amount = (50 * 1) + (100 * 2) + ((units - 150) * 3);
} 
else {
    amount = (50 * 1) + (100 * 2) + (100 * 3) + ((units - 250) * 4);
}


if (units > 150) {
    amount = amount + (amount * 0.20);
}
console.log("--------------------------");
console.log("this is Electricity bill");
console.log("Units: " + units);
console.log("Total Bill: Rs. " + amount); 
console.log("--------------------------");
let unit = 50;

let age = 19;

console.log("this is elgiblity cheaker");
if (age <= 18) {
    console.log("you are not elegible for voting");
}
else {
    console.log("you are elegible for voting");
}
console.log("--------------------------");








console.log("Age cheaker");
let agec = 59;

if (agec <= 12) {
    console.log("Your age is child")
}
else if (agec >=12 && agec <= 20) {
    console.log("Your age is Teenager");
}   
else if (agec >= 20 && agec <= 40)
    {
        console.log("Your age is Adult");
    }
else if(agec >= 40 && agec <=60 )
    {
        console.log("Your age is Middle");
    }
    else
        {
            console.log("Your age is Senior");
        }
        console.log("--------------------------");
        
        
        
        
        let p=10000;
        let n = 7;
        let r;
        let i;
        
        console.log("Intrest Calculator");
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
console.log("Your Balance is : "+i);
console.log("--------------------------");

let month = 11;
console.log("weather cheaker");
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
        
        console.log("--------------------------");
