const product = {name: 't-shirt', price: 1.5};
//const other = product;
const other = {...product};  
other.name = 'pants';

console.log(product);
console.log(other);