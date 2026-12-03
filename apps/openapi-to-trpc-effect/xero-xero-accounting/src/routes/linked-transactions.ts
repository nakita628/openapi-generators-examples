import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkedTransactionSchema, LinkedTransactionsSchema } from '../components'

const t = initTRPC.create()

export const LinkedTransactionsRouter = t.router({
  getLinkedTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          LinkedTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          SourceTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ContactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          Status: Schema.optionalKey(Schema.String),
          TargetTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkedTransactionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLinkedTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(LinkedTransactionSchema))
    .output(Schema.toStandardSchemaV1(LinkedTransactionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLinkedTransactionsLinkedTransactionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ LinkedTransactionID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkedTransactionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkedTransactionsLinkedTransactionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LinkedTransactionID: Schema.String.check(Schema.isUUID()),
          LinkedTransactions: Schema.optionalKey(Schema.Array(LinkedTransactionSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkedTransactionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLinkedTransactionsLinkedTransactionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ LinkedTransactionID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
