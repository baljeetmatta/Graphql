import { ApolloServer,gql } from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";
import { queries, users } from "./db/fakedb.js";
import { randomBytes } from "crypto";
//1. typedefs, resolvers
const typeDefs=gql`
type Query{
    greet:String,
    users:[User],
    userById(id:ID!):User,
    allqueries:[QueryType]
}
    type Mutation{
        addUser(name:String!,email:String!,city:String!):User
    }
    type QueryType{
        id:ID,
        title:String
    }
type User{
    id:ID,
    name:String,
    email:String,
    city:String,
    queries:[QueryType]
}

`

const resolvers={
    Query:{
        greet:()=>{
            return "Hello to Graphpql"
        },
        users:()=>{
            return users;

        },
        allqueries:()=>{
            return queries;

        },
        userById:(_,{id})=>{
            return users.find(u=>u.id==id);


        }

    },
    User:{
        queries:(parent)=>{

            return queries.filter((item)=>item.id==parent.id);
;
        }
    },
    Mutation:{
            addUser:(_,{name,email,city})=>{

                const id=randomBytes(5).toString("hex")
                users.push({
                    name,email,city,id
                })
                return users.find(u=>u.id==id);



            }
    }
}
const server=new ApolloServer({
    typeDefs,
    resolvers,
    plugins:[ApolloServerPluginLandingPageGraphQLPlayground()]
})
server.listen().then(({url})=>{
    console.log("Server started ...",url);
})