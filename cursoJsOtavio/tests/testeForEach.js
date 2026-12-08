const i = [1, 2, 3, 4, 5];
                      //parameters
i.forEach(function(value, index, array) {
    if(value > 2) {
        console.log(`${value} > 2`)
    }
    console.log(index);
});
