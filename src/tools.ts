/**
 * Tool definitions for the V.I.C.T.O.R. MCP server.
 * Schemas and annotations only; handlers live behind the DataSource interface.
 */
import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const month = z.string().regex(/^\d{4}-\d{2}$/);

export const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true } as const;

export const tools = {
  get_overview: {
    description: "Current balance per account, investments, savings jars and net worth.",
    input: z.object({}),
  },
  list_transactions: {
    description: "Transactions in a date range, optionally filtered by account, category or minimum amount.",
    input: z.object({
      from: date,
      to: date,
      account: z.string().optional(),
      category: z.string().optional(),
      min_amount: z.number().nonnegative().optional(),
      limit: z.number().int().min(1).max(500).default(100),
      offset: z.number().int().min(0).default(0),
    }),
  },
  get_monthly_summary: {
    description: "Per-month income, consumption, savings, contributions and one-off expenses.",
    input: z.object({
      from_month: month,
      to_month: month,
      group_by: z.enum(["category", "account", "none"]).default("none"),
    }),
  },
  get_investments: {
    description: "Investment positions, per-asset breakdown and sum of Investment transactions per account.",
    input: z.object({ account: z.string().optional() }),
  },
  get_huchas: {
    description: "Savings jars with balance and monthly contribution.",
    input: z.object({}),
  },
  get_categories: {
    description: "Current categories and subcategories.",
    input: z.object({}),
  },
  get_snapshots: {
    description: "Investment value history over time.",
    input: z.object({ account: z.string().optional(), from: date.optional(), to: date.optional() }),
  },
  get_upcoming_payments: {
    description: "Recurring charges detected from history, projected over the next N days.",
    input: z.object({ days: z.number().int().min(1).max(365).default(30) }),
  },
} as const;

export type ToolName = keyof typeof tools;
