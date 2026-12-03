import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        amount: z
          .number()
          .meta({ description: 'A new amount for the transaction.', examples: [225] })
          .exactOptional(),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({
            description: 'A new cheque number for the transaction.',
            examples: ['503113643691'],
          })
          .exactOptional(),
        date: z
          .string()
          .meta({ description: 'A new date for the transaction.', examples: ['2018-02-27'] })
          .exactOptional(),
        is_transfer: z
          .boolean()
          .meta({ description: 'Whether the transaction is a transfer or not.', examples: [false] })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A new comma-separated set of labels for the transaction.',
            examples: ['foo,bar,baz'],
          })
          .exactOptional(),
        memo: z
          .string()
          .meta({ description: 'A new memo for the transaction.', examples: ['Rent'] })
          .exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z.string().meta({ description: 'A new note for the transaction.' }).exactOptional(),
        payee: z
          .string()
          .meta({ description: 'A new payee for the transaction.', examples: ['Bill'] })
          .exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionsIdAttachments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdAttachments: t.procedure
    .input(
      z.object({
        id: z.int(),
        attachment_id: z
          .int()
          .meta({ description: 'The unique identifier of the attachment.', examples: [1438154] })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ transaction_id: z.int(), attachment_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
