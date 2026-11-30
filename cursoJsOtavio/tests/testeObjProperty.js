function Product(name, price, amount) {
    //this.prodName = name;
    //this.prodPrice = price;
    //this.prodAmount = amount;
                         // Obj,  keys with each property
    Object.defineProperties(this, {
        name: {
            enumerable: true,
            value: name,
            writable: true,
            configurable: true
        },

        price: {
            enumerable: true,
            value: price,
            writable: true,
            configurable: true
        },
    });
                       // Obj,    key,    properties
    Object.defineProperty(this, 'amount', {
        enumerable: true,
        value: amount,
        writable: false,
        configurable: false
    });
}

const p1 = new Product('shirt', 10, 5);

console.log(p1);
