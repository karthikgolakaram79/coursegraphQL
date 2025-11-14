const { products, categories } = require("../db");
exports.Query = {
        hello: () =>{
            return "Hello World!!!!"
        },
        numberOfAnimals: () => {
            return 42;
        },
        price: () => {
            return 99.99;
        },
        isCool: () => {
            return true;
        },
        arrayOfStrings: () => {
            return ["apple", "Banana", "cherry"];
        },
        products: () => products,
        product: (parent, args, context) => {
            console.log('Args:', args);
            const { id } = args;
            return products.find((product) => product.id === id);
        },
        categories: (parent, args, context) => categories,
        category: (parent, args, context) => {
            const { id } = args;
            return categories.find((category) => category.id === id);
        },
    };