import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    userId: v.id("users"),
    completed: v.boolean(),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    dueDate: v.optional(v.number()),
    reminderTime: v.optional(v.string()), // Format: "HH:MM"
    category: v.optional(v.string()),
    recurring: v.boolean(),
    recurringType: v.optional(v.union(v.literal("daily"), v.literal("weekly"), v.literal("monthly"))),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_date", ["userId", "dueDate"])
    .index("by_user_and_completed", ["userId", "completed"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
