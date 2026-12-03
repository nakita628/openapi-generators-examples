import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[size]': v.pipe(v.number(), v.integer()),
          'filter[status]': TransactionStatusEnumSchema,
          'filter[since]': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'filter[until]': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'filter[category]': v.string(),
          'filter[tag]': v.string(),
        }),
      ),
    )
    .output(ListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionIdRelationshipsCategory: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.nullable(CategoryInputResourceIdentifierSchema),
          v.description(
            'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.array(TagInputResourceIdentifierSchema),
          v.description('The tags to add to or remove from the transaction.\n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.array(TagInputResourceIdentifierSchema),
          v.description('The tags to add to or remove from the transaction.\n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
