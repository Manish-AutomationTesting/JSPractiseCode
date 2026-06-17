function checkAge(age) {
    if (age >= 18) {
        console.log("You are eligible to vote");

    } else {
        console.log("You are not eligible to vote");
    }

}

checkAge(20);
checkAge(15);

console.log("=====================================");
function checkNumber(num) {
    if (num > 0) {
        console.log("The number is positive");
    } else if (num < 0) {
        console.log("The number is negative");
    } else {
        console.log("The number is zero");
    }
}

function checkNumber(num) {
    if (num > 0) {
        console.log("the number is +ve");
    } else if (num < 0) {
        console.log("the number is -ve");

    } else {
        console.log("the number is zero");
    }
}

checkNumber(5);
checkNumber(-3);
checkNumber(0);

console.log("******************");
//Nested if-else
function checkgrade(score) {
    let grade;
    if (score >= 90) {
        grade = 'A';
    } else
        if (score >= 80) {
            grade = 'B';

        } else if (score >= 60) {
            grade = 'C';
        } else if (score >= 50) {
            grade = 'D';
        } else {
            grade = 'E';
        }
    console.log(grade);
}


checkgrade(50);
checkgrade(67);
checkgrade(87);
checkgrade(30);

//

console.log("******************");
let browser = "chrome";
if (browser == "chrome") {
    console.log("Launch chrome browser");

}if (browser == "firefox") {
        console.log("Launch firefox browser");
    } if (browser == "IE") {
            console.log("Launch Internet Explorer browser");
        } else {
            console.log("Please pass the correct browser.....");
        }


//if-else if        
console.log("******************");
let browser = "opera";
if (browser == "chrome") {
    console.log("Launch chrome browser");

} else
    if (browser == "firefox") {
        console.log("Launch firefox browser");
    } else
        if (browser == "IE") {
            console.log("Launch Internet Explorer browser");
        } else {
            console.log("Please pass the correct browser.....");
        }

        
    //A 'break' statement can only be used within an enclosing iteration or switch statement
