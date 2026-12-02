//   Get and Set on Object properties
function Product(name, amount, price) {
    this.name = name;
    this.price = price;

    Object.defineProperty(this, 'amount', {
        enumerable: true,
        //value: amount,   -   "get" will do the value hole
        //writable: true,   - "set" will do the writable hole
        configurable: true,
        get: function() {
            return amount;
        }
    });
}

const p1 = new Product('t-shirt', 5, 10);

console.log(p1);
console.log(p1.amount);
