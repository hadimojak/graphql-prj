import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFileSync } from "fs";
import path from "path";
import { gql } from "graphql-tag";

const typeDefs = gql(
  readFileSync(path.resolve(__dirname, "./schema/schema.graphql"), {
    encoding: "utf-8",
  })
);

async function startAppolloServer() {
  const server = new ApolloServer({ typeDefs });
  const data = await startStandaloneServer(server);
  console.log(data);

  console.log(`server is runnig on ${data.url}`);
}

startAppolloServer();
