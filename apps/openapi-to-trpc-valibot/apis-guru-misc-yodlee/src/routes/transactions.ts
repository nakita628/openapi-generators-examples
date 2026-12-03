import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TransactionCategorizationRuleInfoSchema,
  TransactionCategorizationRuleResponseSchema,
  TransactionCategorizationRuleSchema,
  TransactionCategoryRequestSchema,
  TransactionCategoryResponseSchema,
  TransactionCountResponseSchema,
  TransactionResponseSchema,
  UpdateCategoryRequestSchema,
  UpdateTransactionSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.string(),
          baseType: v.string(),
          categoryId: v.string(),
          categoryType: v.string(),
          container: v.string(),
          detailCategoryId: v.string(),
          fromDate: v.string(),
          highLevelCategoryId: v.string(),
          keyword: v.string(),
          skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          toDate: v.string(),
          top: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          type: v.string(),
        }),
      ),
    )
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCategories: t.procedure.output(TransactionCategoryResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTransactionsCategories: t.procedure.input(UpdateCategoryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransactionsCategories: t.procedure.input(TransactionCategoryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionsCategoriesRules: t.procedure
    .output(v.array(TransactionCategorizationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRules: t.procedure
    .input(v.partial(v.object({ action: v.string(), ruleParam: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        rule: TransactionCategorizationRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      v.object({
        action: v.optional(v.literal('run'), 'run'),
        ruleId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCategoriesTxnRules: t.procedure
    .output(TransactionCategorizationRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsCategoriesCategoryId: t.procedure
    .input(
      v.object({
        categoryId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCount: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.string(),
          baseType: v.string(),
          categoryId: v.string(),
          categoryType: v.string(),
          container: v.string(),
          detailCategoryId: v.string(),
          fromDate: v.string(),
          highLevelCategoryId: v.string(),
          keyword: v.string(),
          toDate: v.string(),
          type: v.string(),
        }),
      ),
    )
    .output(TransactionCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsTransactionId: t.procedure
    .input(
      v.object({
        transactionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        transaction: UpdateTransactionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
