import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CategoryInputResourceIdentifierSchema,
  GetTransactionResponseSchema,
  ListTransactionsResponseSchema,
  TagInputResourceIdentifierSchema,
  TransactionStatusEnumSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'filter[status]': Schema.optionalKey(TransactionStatusEnumSchema),
          'filter[since]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[until]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[tag]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTransactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTransactionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionIdRelationshipsCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          data: Schema.NullOr(CategoryInputResourceIdentifierSchema).annotate({
            description:
              'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          data: Schema.Array(TagInputResourceIdentifierSchema).annotate({
            description: 'The tags to add to or remove from the transaction.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.String,
          data: Schema.Array(TagInputResourceIdentifierSchema).annotate({
            description: 'The tags to add to or remove from the transaction.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
