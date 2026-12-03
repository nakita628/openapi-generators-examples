import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachmentSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('A new amount for the transaction.'),
            v.metadata({ examples: [225] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a new category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        cheque_number: v.optional(
          v.pipe(
            v.string(),
            v.description('A new cheque number for the transaction.'),
            v.metadata({ examples: ['503113643691'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('A new date for the transaction.'),
            v.metadata({ examples: ['2018-02-27'] }),
          ),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction is a transfer or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description('A new comma-separated set of labels for the transaction.'),
            v.metadata({ examples: ['foo,bar,baz'] }),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.string(),
            v.description('A new memo for the transaction.'),
            v.metadata({ examples: ['Rent'] }),
          ),
        ),
        needs_review: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        note: v.optional(v.pipe(v.string(), v.description('A new note for the transaction.'))),
        payee: v.optional(
          v.pipe(
            v.string(),
            v.description('A new payee for the transaction.'),
            v.metadata({ examples: ['Bill'] }),
          ),
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdAttachments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdAttachments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attachment_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of the attachment.'),
            v.metadata({ examples: [1438154] }),
          ),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        transaction_id: v.pipe(v.number(), v.integer()),
        attachment_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
