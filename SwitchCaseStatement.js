function checkDayOfWeek(dayNumber){
    let day;
    switch(dayNumber){
        case 0:
            day="Sunday";
            break;

        case 1:
            day="Monday";
            break;
        
        case 2:
            day="Tuesday";
            break;

        case 3:
            day="Wednesday";
            break;

        case 4:
            day="Thursday";
            break;

        case 5:
            day="Friday";
            break;

        case 6:
            day="Saterday";
            break;

        default:
            console.log("Invalid day");
            break; 
    }
return day;

}

console.log(checkDayOfWeek(0));
console.log(checkDayOfWeek(3));
console.log(checkDayOfWeek(5));
//console.log(checkDayOfWeek(8));//Invalid day
//undefined
checkDayOfWeek(9);//Invalid day

console.log("***********************************");
//
let browser="Chrome";
switch (browser) {
    case "Chrome":
        console.log("Launch chrome");
        break;

    case "Chrome":
        console.log("Launch FF");
        break;

    case "Chrome":
        console.log("Launch IE");
        break;

    default:
        console.log("Invalid browser, please pass correct browser");
        break;
}

//multi env: dev, qa, stage, uat, prod
//multi user: admin, customer, seller, distributor, cat manager

