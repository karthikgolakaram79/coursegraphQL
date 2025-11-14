const { ApolloServer }  = require("apollo-server");
const { typeDefs }  = require("./schema");
const { products, categories } = require("./db");
const { Query } = require("./resolvers/Query");
const { Category } = require("./resolvers/Category");
const { Product } = require("./resolvers/Product");

////Need to define type definitinos and resolvers here

//TypeDefinition -> Schema is the structure of the data
//Resolvers -> Functions that fetch the data for each type defined in the schema

const server = new ApolloServer({
    typeDefs,
    resolvers: {
        Query,
        Category,
        Product
    },
});

server.listen().then(({ url}) => {
    console.log(`Server ready at ${url}`);
})