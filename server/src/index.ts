import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schemas
import {
  createUserInputSchema,
  signInInputSchema,
  createConversationInputSchema,
  createMessageInputSchema,
  sendMessageInputSchema,
  getConversationInputSchema,
  getUserConversationsInputSchema
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { signInUser } from './handlers/sign_in_user';
import { createConversation } from './handlers/create_conversation';
import { createMessage } from './handlers/create_message';
import { sendMessage } from './handlers/send_message';
import { getConversation } from './handlers/get_conversation';
import { getUserConversations } from './handlers/get_user_conversations';
import { countConversationMessages } from './handlers/count_conversation_messages';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check endpoint
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User management routes
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  signInUser: publicProcedure
    .input(signInInputSchema)
    .query(({ input }) => signInUser(input)),

  // Conversation management routes
  createConversation: publicProcedure
    .input(createConversationInputSchema)
    .mutation(({ input }) => createConversation(input)),

  getUserConversations: publicProcedure
    .input(getUserConversationsInputSchema)
    .query(({ input }) => getUserConversations(input)),

  getConversation: publicProcedure
    .input(getConversationInputSchema)
    .query(({ input }) => getConversation(input)),

  // Message management routes
  createMessage: publicProcedure
    .input(createMessageInputSchema)
    .mutation(({ input }) => createMessage(input)),

  sendMessage: publicProcedure
    .input(sendMessageInputSchema)
    .mutation(({ input }) => sendMessage(input)),

  // Utility routes
  countConversationMessages: publicProcedure
    .input(getConversationInputSchema)
    .query(({ input }) => countConversationMessages(input.conversation_id)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();