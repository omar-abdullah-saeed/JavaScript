// Divisibillity check:-

// let num1=100;
// if (num1 % 10==0) {
//     console.log("good");
// } else {
//      console.log("bad");
// }

//userProfile

// let name= prompt ("name")
// let age= prompt ("age")
// alert (` ${name} is ${age} year's old `)

//Quarterlly months

// let quarter = prompt("Enter month name: ");

// switch (quarter) {
//   case "jan": case "feb": case "mar":
//     console.log("Quarter - 1");
//     break;
//   case "april": case "may":case "june":
//     console.log("Quarter - 2");
//     break;
//   case "july": case"august" :case"sep":
//     console.log("Quarter - 3");
//     break;
//   case "oct" : case"nov":case"dec" :
//     console.log("Quarter - 4");
//     break;
//   default:
//     console.log("invalid");
// }



//Golden string

// let material="Golden"
// if (material.startsWith("A")||material.startsWith("a") && material.length > 5) {
//     console.log(true);
// } else {
//     console.log(false);
// }


//Largest number

let a=Number (prompt ('Enter number of a:'))
let b=Number (prompt ('Enter number of b:'))
let c=Number (prompt ('Enter number of c:'))

if (a>b && a>c) {
    console.log('"a"is greater than "b" and "c"')
} else if(b>a && b>c) {
     console.log('"b"is greater than "a" and "c"')
}
else if(c>a && c>b){
 console.log('"c"is greater than "a" and "b"')
}
else{
 console.log('two numbers have eqal value')
}

