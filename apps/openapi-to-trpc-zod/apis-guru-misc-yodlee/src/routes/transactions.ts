import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        accountId: z.string().exactOptional(),
        baseType: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        container: z.string().exactOptional(),
        detailCategoryId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        highLevelCategoryId: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        skip: z.int32().exactOptional(),
        toDate: z.string().exactOptional(),
        top: z.int32().exactOptional(),
        type: z.string().exactOptional(),
      }),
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
    .output(z.array(TransactionCategorizationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRules: t.procedure
    .input(z.object({ action: z.string().exactOptional(), ruleParam: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      z.object({
        ruleId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        rule: TransactionCategorizationRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      z.object({
        action: z.literal('run').default('run'),
        ruleId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      z.object({
        ruleId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        categoryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCount: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        baseType: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        container: z.string().exactOptional(),
        detailCategoryId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        highLevelCategoryId: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(TransactionCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsTransactionId: t.procedure
    .input(
      z.object({
        transactionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        transaction: UpdateTransactionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
