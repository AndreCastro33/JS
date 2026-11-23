const num1 = [1, 2, 3];
const num2 = [4, 5, 6];
// With "concat" method
const concat = num1.concat(num2, [7, 8, 9]);
console.log(concat)
// "Manual" test with 'For'
for(i = 0 ;i < num2.length ;i++ ) {
    num1.push(num2[i]);
} 
console.log(num1);
// With "..." (spread)
const num3 = [1, 2, 3];
const array = [...num3, ...num2];
console.log(array);
