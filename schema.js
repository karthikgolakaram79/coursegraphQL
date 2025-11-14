const { gql }  = require("apollo-server");

exports.typeDefs = gql`
    type Query {
        hello: String
        numberOfAnimals: Int
        price : Float
        isCool: Boolean
        arrayOfStrings: [String!]!
        products: [Product!]!
        product(id: ID!): Product
        categories: [Category!]!
        category(id: ID!): Category
    }


    type Product {
        id : ID!
        name : String!
        price : Float!
        description : String!
        quantity : Int!
        onSale : Boolean!
        image : String!
        category: Category!
    }

    type Category {
        id : ID!
        name : String!
        products: [Product!]!
    }
 `