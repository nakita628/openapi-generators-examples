import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ include_accounts: v.boolean() })))
    .output(BudgetSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetId: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BudgetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccounts: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(AccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdAccounts: t.procedure
    .input(v.object({ budget_id: v.string(), account: SaveAccountSchema }))
    .output(AccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountId: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountIdTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        account_id: v.string(),
        since_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['uncategorized', 'unapproved'])),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategories: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(CategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryId: t.procedure
    .input(v.object({ budget_id: v.string(), category_id: v.string() }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryIdTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        category_id: v.string(),
        since_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['uncategorized', 'unapproved'])),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonths: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(MonthSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonth: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(MonthDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
      }),
    )
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
        category: SaveMonthCategorySchema,
      }),
    )
    .output(SaveCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocations: t.procedure
    .input(v.object({ budget_id: v.string() }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocationsPayeeLocationId: t.procedure
    .input(v.object({ budget_id: v.string(), payee_location_id: v.string() }))
    .output(PayeeLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayees: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(PayeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeId: t.procedure
    .input(v.object({ budget_id: v.string(), payee_id: v.string() }))
    .output(PayeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdPayeeLocations: t.procedure
    .input(v.object({ budget_id: v.string(), payee_id: v.string() }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        payee_id: v.string(),
        since_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['uncategorized', 'unapproved'])),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ScheduledTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactionsScheduledTransactionId: t.procedure
    .input(v.object({ budget_id: v.string(), scheduled_transaction_id: v.string() }))
    .output(ScheduledTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdSettings: t.procedure
    .input(v.object({ budget_id: v.string() }))
    .output(BudgetSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        since_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['uncategorized', 'unapproved'])),
        last_knowledge_of_server: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactions: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        transaction: v.optional(SaveTransactionSchema),
        transactions: v.optional(v.array(SaveTransactionSchema)),
      }),
    )
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdTransactions: t.procedure
    .input(v.object({ budget_id: v.string(), transactions: v.array(SaveTransactionWithIdSchema) }))
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsBulk: t.procedure
    .input(v.object({ budget_id: v.string(), transactions: v.array(SaveTransactionSchema) }))
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsImport: t.procedure
    .input(v.object({ budget_id: v.string() }))
    .output(TransactionsImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(v.object({ budget_id: v.string(), transaction_id: v.string() }))
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(
      v.object({
        budget_id: v.string(),
        transaction_id: v.string(),
        transaction: SaveTransactionSchema,
      }),
    )
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(v.object({ budget_id: v.string(), transaction_id: v.string() }))
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
