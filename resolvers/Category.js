const { products } = require("../db");
exports.Category={
        products: (parents, args, context) => {
            const categoryId = parents.id;
            return products.filter((product) => product.categoryId === categoryId);
        }
    };