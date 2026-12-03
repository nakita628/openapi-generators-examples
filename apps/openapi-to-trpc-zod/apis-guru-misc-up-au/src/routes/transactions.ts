import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[size]': z.int().exactOptional(),
        'filter[status]': TransactionStatusEnumSchema.exactOptional(),
        'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[tag]': z.string().exactOptional(),
      }),
    )
    .output(ListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionIdRelationshipsCategory: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        data: CategoryInputResourceIdentifierSchema.nullable().meta({
          description:
            'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        data: z
          .array(TagInputResourceIdentifierSchema)
          .meta({ description: 'The tags to add to or remove from the transaction.\n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdRelationshipsTags: t.procedure
    .input(
      z.object({
        transactionId: z.string(),
        data: z
          .array(TagInputResourceIdentifierSchema)
          .meta({ description: 'The tags to add to or remove from the transaction.\n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
