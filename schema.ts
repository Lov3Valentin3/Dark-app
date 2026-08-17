import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  varchar,
  jsonb,
} from "drizzle-orm/pg-core";

// Parents table
export const parents = pgTable("parents", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  subscriptionPlan: varchar("subscription_plan", { length: 50 }).default("free"),
  subscriptionActive: boolean("subscription_active").default(false),
  subscriptionExpiry: timestamp("subscription_expiry"),
  notificationsEnabled: boolean("notifications_enabled").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Children table
export const children = pgTable("children", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").notNull().references(() => parents.id, { onDelete: "cascade" }),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  age: integer("age").notNull(),
  favoriteColor: varchar("favorite_color", { length: 50 }),
  favoriteChristmasActivity: text("favorite_christmas_activity"),
  elfId: integer("elf_id"),
  username: varchar("username", { length: 100 }).unique(),
  passwordHash: text("password_hash"),
  totalLettersSent: integer("total_letters_sent").default(0),
  achievements: jsonb("achievements").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Elves table
export const elves = pgTable("elves", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  gender: varchar("gender", { length: 10 }),
  biography: text("biography"),
  personality: text("personality"),
  hobbies: jsonb("hobbies").$type<string[]>().default([]),
  christmasJob: varchar("christmas_job", { length: 200 }),
  favoriteTreats: jsonb("favorite_treats").$type<string[]>().default([]),
  funFacts: jsonb("fun_facts").$type<string[]>().default([]),
  avatarUrl: text("avatar_url"),
  accentColor: varchar("accent_color", { length: 50 }),
  available: boolean("available").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Letters table
export const letters = pgTable("letters", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  elfId: integer("elf_id").notNull(),
  content: text("content").notNull(),
  fromChild: boolean("from_child").notNull(),
  isRead: boolean("is_read").default(false),
  sentiment: varchar("sentiment", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Conversation memory table
export const conversationMemory = pgTable("conversation_memory", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  memoryKey: varchar("memory_key", { length: 100 }).notNull(),
  memoryValue: text("memory_value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Certificates table
export const certificates = pgTable("certificates", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  certificateType: varchar("certificate_type", { length: 100 }).notNull(),
  title: varchar("title", { length: 200 }),
  unlockedAt: timestamp("unlocked_at").defaultNow(),
  isPremium: boolean("is_premium").default(false),
  isPurchased: boolean("is_purchased").default(false),
});

// Videos table
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
  elfId: integer("elf_id"),
  isPersonalized: boolean("is_personalized").default(false),
  isPremium: boolean("is_premium").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Child video access
export const childVideos = pgTable("child_videos", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  videoId: integer("video_id").notNull().references(() => videos.id, { onDelete: "cascade" }),
  watchedAt: timestamp("watched_at").defaultNow(),
});

// Games table
export const games = pgTable("games", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  gameType: varchar("game_type", { length: 100 }),
  isPremium: boolean("is_premium").default(false),
  maxScore: integer("max_score").default(100),
  createdAt: timestamp("created_at").defaultNow(),
});

// Game scores
export const gameScores = pgTable("game_scores", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  gameId: integer("game_id").notNull().references(() => games.id, { onDelete: "cascade" }),
  score: integer("score").default(0),
  completedAt: timestamp("completed_at").defaultNow(),
});

// Daily inspirations
export const dailyInspirations = pgTable("daily_inspirations", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  author: varchar("author", { length: 100 }).default("The North Pole"),
  activeDate: timestamp("active_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Notifications
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").notNull().references(() => parents.id, { onDelete: "cascade" }),
  childId: integer("child_id").references(() => children.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 200 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Subscriptions
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").notNull().references(() => parents.id, { onDelete: "cascade" }),
  plan: varchar("plan", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).default("active"),
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date"),
  amount: integer("amount"),
  currency: varchar("currency", { length: 10 }).default("USD"),
  createdAt: timestamp("created_at").defaultNow(),
});
