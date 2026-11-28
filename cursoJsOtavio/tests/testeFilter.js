const numbers = [1, 2, 3, 4, 5];
                         //method         //parameters - callback func
const biggerNum = numbers.filter(function(value, index, array) {
    if(value > 3) return console.log(value);
});
