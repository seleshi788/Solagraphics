import { pgTable, text, integer, doublePrecision, boolean, timestamp, serial } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const quotes = pgTable('quotes', {
  id: text('id').primaryKey(), // From client QuoteRequest
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  serviceId: text('service_id').notNull(),
  productType: text('product_type').notNull(),
  quantity: integer('quantity').notNull(),
  size: text('size').notNull(),
  paperType: text('paper_type'),
  finish: text('finish'),
  pages: text('pages'),
  urgent: boolean('urgent').notNull().default(false),
  notes: text('notes'),
  contactName: text('contact_name').notNull(),
  contactEmail: text('contact_email').notNull(),
  contactPhone: text('contact_phone'),
  estimatedPrice: doublePrecision('estimated_price').notNull(),
  status: text('status').notNull().default('pending'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  quotes: many(quotes),
}));

export const quotesRelations = relations(quotes, ({ one }) => ({
  user: one(users, {
    fields: [quotes.userId],
    references: [users.id],
  }),
}));
