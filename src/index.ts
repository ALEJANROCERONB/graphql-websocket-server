import http from 'http';
import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';
import dotenv from 'dotenv';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

dotenv.config();

async function bootstrap() {
  const app = express();
  const httpServer = http.createServer(app);

  const schema = makeExecutableSchema({ typeDefs, resolvers });

  const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
  const serverCleanup = useServer({ schema }, wsServer);

  const server = new ApolloServer({
    schema,
    plugins: [{
      async serverWillStart() {
        return {
          async drainServer() { await serverCleanup.dispose(); },
        };
      },
    }],
  });

  await server.start();
  app.use('/graphql', express.json(), expressMiddleware(server));

  const PORT = process.env.PORT || 4000;
  httpServer.listen(PORT, () => {
    console.log(`🚀 GraphQL HTTP: http://localhost:${PORT}/graphql`);
    console.log(`🔌 GraphQL WS:   ws://localhost:${PORT}/graphql`);
  });
}

bootstrap();
