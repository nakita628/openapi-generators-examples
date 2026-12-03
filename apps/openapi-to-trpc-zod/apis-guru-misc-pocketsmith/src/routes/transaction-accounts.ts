import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionAccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionAccountsRouter = t.router({
  getTransactionAccountsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TransactionAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionAccountsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        institution_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new institution for the transaction account.',
            examples: [42],
          })
          .exactOptional(),
        starting_balance: z
          .number()
          .meta({
            description: 'The starting balance amount of the transaction account.',
            examples: [3547.45],
          })
          .exactOptional(),
        starting_balance_date: z
          .string()
          .meta({
            description: 'The starting balance date of the transaction account.',
            examples: ['2015-03-15'],
          })
          .exactOptional(),
      }),
    )
    .output(TransactionAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionAccountsIdTransactions: t.procedure
    .input(
      z.object({
        id: z.int(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        updated_since: z.string().exactOptional(),
        uncategorised: z.int().exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z.int().exactOptional(),
        search: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionAccountsIdTransactions: t.procedure
    .input(
      z.object({
        id: z.int(),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({ description: 'A cheque number for the transaction.' })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description: 'The date when the transaction occurred.',
            examples: ['2018-02-27'],
          }),
        is_transfer: z
          .boolean()
          .meta({
            description: 'Whether the transaction should be indicated as a transfer.',
            examples: [false],
          })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A set of comma-separated labels for the transaction.',
            examples: ['lunch,mexican'],
          })
          .exactOptional(),
        memo: z.string().meta({ description: 'A memo for the transaction.' }).exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description: 'A note for the transaction.',
            examples: ['I really enjoyed the loaded corn chips'],
          })
          .exactOptional(),
        payee: z
          .string()
          .meta({ description: 'The payee/merchant of the transaction.', examples: ['Tex Otago'] }),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
