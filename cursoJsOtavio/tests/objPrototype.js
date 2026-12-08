function Product(name, price) {
    this.name = name;
    this.price = price; 
}

Product.prototype.descount = function(value) {
    this.price = this.price - ((value/100) * this.price);
    return this.price;
}

const p1 = new Product('tshirt', 10);

console.log(p1.descount(15));
// Using the constructor "Product" prototype in a literal object
const p2 = {
    name: 'pants',
    price: 20
}

Object.setPrototypeOf(p2, Product.prototype);
console.log(p2.descount(10))
