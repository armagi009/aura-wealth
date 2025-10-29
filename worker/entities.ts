/**
 * Defines the Durable Object entities for the application.
 */
import { IndexedEntity } from "./core-utils";
import type { User, Chat, ChatMessage, UserProfile, PortfolioPlan, ProfileState } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
// USER ENTITY (from boilerplate, kept for build compatibility)
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// CHAT BOARD ENTITY (from boilerplate, kept for build compatibility)
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
}
// AURA WEALTH PROFILE ENTITY
export class ProfileEntity extends IndexedEntity<ProfileState> {
  static readonly entityName = "profile";
  static readonly indexName = "profiles";
  static readonly initialState: ProfileState = {
    id: "",
    profile: {
      userId: "",
      goals: [],
      financialDNA: {
        incomeVolatility: 'Low',
        debtComfortLevel: 'Low',
        investmentPreferences: [],
      },
      behavioralBiases: [],
      externalAccounts: [],
    },
    plan: {
      assets: [],
      goalMappings: {},
    },
    financialSummary: {
      assets: 0,
      liabilities: 0,
      netWorth: 0,
    },
  };
}