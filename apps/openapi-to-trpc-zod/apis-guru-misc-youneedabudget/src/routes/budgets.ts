import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountResponseSchema,
  AccountsResponseSchema,
  BudgetDetailResponseSchema,
  BudgetSettingsResponseSchema,
  BudgetSummaryResponseSchema,
  BulkResponseSchema,
  CategoriesResponseSchema,
  CategoryResponseSchema,
  HybridTransactionsResponseSchema,
  MonthDetailResponseSchema,
  MonthSummariesResponseSchema,
  PayeeLocationResponseSchema,
  PayeeLocationsResponseSchema,
  PayeeResponseSchema,
  PayeesResponseSchema,
  SaveAccountSchema,
  SaveCategoryResponseSchema,
  SaveMonthCategorySchema,
  SaveTransactionSchema,
  SaveTransactionWithIdSchema,
  SaveTransactionsResponseSchema,
  ScheduledTransactionResponseSchema,
  ScheduledTransactionsResponseSchema,
  TransactionResponseSchema,
  TransactionsImportResponseSchema,
  TransactionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const budgetsRouter = t.router({
  getBudgets: t.procedure
    .input(z.object({ include_accounts: z.boolean().exactOptional() }))
    .output(BudgetSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetId: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BudgetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccounts: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(AccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdAccounts: t.procedure
    .input(z.object({ budget_id: z.string(), account: SaveAccountSchema }))
    .output(AccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountId: t.procedure
    .input(z.object({ budget_id: z.string(), account_id: z.uuid() }))
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountIdTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        account_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategories: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(CategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryId: t.procedure
    .input(z.object({ budget_id: z.string(), category_id: z.string() }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryIdTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        category_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonths: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(MonthSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonth: t.procedure
    .input(z.object({ budget_id: z.string(), month: z.iso.date() }))
    .output(MonthDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(z.object({ budget_id: z.string(), month: z.iso.date(), category_id: z.string() }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        month: z.iso.date(),
        category_id: z.string(),
        category: SaveMonthCategorySchema,
      }),
    )
    .output(SaveCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocations: t.procedure
    .input(z.object({ budget_id: z.string() }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocationsPayeeLocationId: t.procedure
    .input(z.object({ budget_id: z.string(), payee_location_id: z.string() }))
    .output(PayeeLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayees: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(PayeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeId: t.procedure
    .input(z.object({ budget_id: z.string(), payee_id: z.string() }))
    .output(PayeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdPayeeLocations: t.procedure
    .input(z.object({ budget_id: z.string(), payee_id: z.string() }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        payee_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ScheduledTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactionsScheduledTransactionId: t.procedure
    .input(z.object({ budget_id: z.string(), scheduled_transaction_id: z.string() }))
    .output(ScheduledTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdSettings: t.procedure
    .input(z.object({ budget_id: z.string() }))
    .output(BudgetSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactions: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        transaction: SaveTransactionSchema.exactOptional(),
        transactions: z.array(SaveTransactionSchema).exactOptional(),
      }),
    )
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdTransactions: t.procedure
    .input(z.object({ budget_id: z.string(), transactions: z.array(SaveTransactionWithIdSchema) }))
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsBulk: t.procedure
    .input(z.object({ budget_id: z.string(), transactions: z.array(SaveTransactionSchema) }))
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsImport: t.procedure
    .input(z.object({ budget_id: z.string() }))
    .output(TransactionsImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(z.object({ budget_id: z.string(), transaction_id: z.string() }))
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(
      z.object({
        budget_id: z.string(),
        transaction_id: z.string(),
        transaction: SaveTransactionSchema,
      }),
    )
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(z.object({ budget_id: z.string(), transaction_id: z.string() }))
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
