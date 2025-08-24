import { z } from 'zod';

// User schema
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Input schema for user registration/creation
export const createUserInputSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1, "Name is required")
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Input schema for user sign-in
export const signInInputSchema = z.object({
  email: z.string().email()
});

export type SignInInput = z.infer<typeof signInInputSchema>;

// Conversation schema
export const conversationSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  title: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Conversation = z.infer<typeof conversationSchema>;

// Input schema for creating conversations
export const createConversationInputSchema = z.object({
  user_id: z.number(),
  title: z.string().min(1, "Title is required")
});

export type CreateConversationInput = z.infer<typeof createConversationInputSchema>;

// Message schema
export const messageSchema = z.object({
  id: z.number(),
  conversation_id: z.number(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  created_at: z.coerce.date()
});

export type Message = z.infer<typeof messageSchema>;

// Input schema for creating messages
export const createMessageInputSchema = z.object({
  conversation_id: z.number(),
  role: z.enum(['user', 'assistant']),
  content: z.string().min(1, "Content is required")
});

export type CreateMessageInput = z.infer<typeof createMessageInputSchema>;

// Input schema for sending a chat message (used by frontend)
export const sendMessageInputSchema = z.object({
  conversation_id: z.number().optional(), // Optional for new conversations
  user_id: z.number().optional(), // Optional for anonymous users
  content: z.string().min(1, "Message content is required")
});

export type SendMessageInput = z.infer<typeof sendMessageInputSchema>;

// Response schema for chat messages
export const chatResponseSchema = z.object({
  conversation_id: z.number(),
  user_message: messageSchema,
  assistant_message: messageSchema,
  requires_signin: z.boolean().optional()
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;

// Schema for getting conversation history
export const getConversationInputSchema = z.object({
  conversation_id: z.number(),
  user_id: z.number().optional() // Optional for validation
});

export type GetConversationInput = z.infer<typeof getConversationInputSchema>;

// Schema for getting user conversations
export const getUserConversationsInputSchema = z.object({
  user_id: z.number()
});

export type GetUserConversationsInput = z.infer<typeof getUserConversationsInputSchema>;

// Conversation with messages schema for detailed responses
export const conversationWithMessagesSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  title: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  messages: z.array(messageSchema)
});

export type ConversationWithMessages = z.infer<typeof conversationWithMessagesSchema>;