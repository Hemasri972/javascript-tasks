let numbers = [1, 2, 3, 4, 5, 6];
let doubled = numbers.map(function(num) {
  return num * 2;
});
let evens = numbers.filter(function(num) {
  return num % 2 === 0;
});

console.log("Doubled:", doubled);
console.log("Even numbers:", evens);
