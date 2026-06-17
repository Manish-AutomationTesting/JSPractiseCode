//1. var: old way
//ES6 //echma script
//scope: var
//functionally/locallly + global scope

var x=10;
function test(){        
    var y=20;
}

console.log(x);

var pop="Hi JS";
function rel(){
    var top="Hello JS";
    console.log(top);
}


rel();
console.log(pop);

var browser="chrome";
var broser ="firefox";
console.log(broser);

browser="Edge";
console.log(browser);

var g;
console.log(g);//undefined

g="Hello World";
console.log(g);//Hello World

//issue with var:

var flag="Hey Naveen";
var t1=4;

if(t1>3){
    var flag="Hey Tom";   
}

console.log(flag);

//let :
//scope: block scoped

let m="Hey naveen";
let time =4;
if(time>3){
let mesg ="hey how are you";
}

//console.log(mesg);//ReferenceError: mesg is not defined
console.log(m);

let len=6;
len=19;
console.log(len);

//const:

const mg="Hey Naveen";
//mg="hey tom";
//console.log(mg);//TypeError: Assignment to constant variable.

const days=7;
//days=5;
 //console.log(100* days);//TypeError: Assignment to constant variable.

 //
 const p=1000;
 console.log(p);

 var hh=10;
 var hh=20;
 



