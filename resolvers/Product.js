const { categories } = require("../db");
exports.Product = { category: (parents, args, context) => {
            const categoryId = parents.categoryId;
            return categories.find((category) => category.id === categoryId);
        }
    };