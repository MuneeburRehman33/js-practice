let age = 17;

if (age < 13) {
  console.log("child");
} else if (age <= 17) {
  console.log("Teenager");
} else if (age <= 64) {
  console.log("Adult");
} else {
  console.log("Senior");
}

function checkNumber (number) {
    if (number % 2 === 0) {
        console.log("Even");
    }
    else {
        console.log("Odd");
    }
}
checkNumber(6); //Even
checkNumber(7); //Odd



function GradeCalculator (score) {
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else if (score >= 60) {
  console.log("D");
} else {
  console.log("F");
}

}
GradeCalculator(95);
GradeCalculator(82);
GradeCalculator(71);
GradeCalculator(65);
GradeCalculator(40);


let hasId = true;

function ClubEntrance (agee) {
    if (agee >= 18 && hasId) {
        console.log("Welcome");
    } 
    else {
        console.log("Sorry, you cannot enter.")
    }
}

ClubEntrance(17);

console.log(10 % 3);     // I think the 1 will return.
console.log(5 === "5");  // I think false because value and type both should be same
console.log(5 == "5");   // I think true because value should be same not type

