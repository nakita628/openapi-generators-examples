import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TransactionsEnrichGetRequestSchema,
  TransactionsEnrichGetResponseSchema,
  TransactionsGetRequestSchema,
  TransactionsGetResponseSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRecurringGetResponseSchema,
  TransactionsRefreshRequestSchema,
  TransactionsRefreshResponseSchema,
  TransactionsSyncRequestSchema,
  TransactionsSyncResponseSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  postTransactionsEnrich: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsEnrichGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsEnrichGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsRecurringGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRecurringGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRecurringGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsSync: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
