const fullname = "Muneeb Ur Rehman";
let age = 32;
let city = "Magdeburg";
let isJobSeeker = true;
console.log(`My name is ${fullname} and I live in ${city}`);

let productCost = 49.99;
let germanVat = 19; // percentange

let calPercentage = productCost * germanVat / 100;
let finalPrice = productCost + calPercentage;
console.log(finalPrice.toFixed(2));

console.log(typeof "hello");
console.log(typeof 324);
console.log(typeof false);
console.log(typeof null);
console.log(typeof undefined);

console.log("5" + 3); // I think it just simply add the string with number
console.log("5" - 3); // It should be minus because js pretend this calculation because of minus

for (var i = 0; i < 3; i++) {}
console.log(i);

for (let i = 0; i < 3; i++) {
  // do something
  console.log(i);  // error, i does not exist anymore
}
