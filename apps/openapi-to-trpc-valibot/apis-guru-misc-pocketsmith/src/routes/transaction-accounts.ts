import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransactionAccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionAccountsRouter = t.router({
  getTransactionAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TransactionAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        institution_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a new institution for the transaction account.',
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        starting_balance: v.optional(
          v.pipe(
            v.number(),
            v.description('The starting balance amount of the transaction account.'),
            v.metadata({ examples: [3547.45] }),
          ),
        ),
        starting_balance_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting balance date of the transaction account.'),
            v.metadata({ examples: ['2015-03-15'] }),
          ),
        ),
      }),
    )
    .output(TransactionAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionAccountsIdTransactions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        updated_since: v.optional(v.string()),
        uncategorised: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.picklist(['debit', 'credit'])),
        needs_review: v.optional(v.pipe(v.number(), v.integer())),
        search: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionAccountsIdTransactions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        cheque_number: v.optional(
          v.pipe(v.string(), v.description('A cheque number for the transaction.')),
        ),
        date: v.pipe(
          v.string(),
          v.description('The date when the transaction occurred.'),
          v.metadata({ examples: ['2018-02-27'] }),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction should be indicated as a transfer.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description('A set of comma-separated labels for the transaction.'),
            v.metadata({ examples: ['lunch,mexican'] }),
          ),
        ),
        memo: v.optional(v.pipe(v.string(), v.description('A memo for the transaction.'))),
        needs_review: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the transaction.'),
            v.metadata({ examples: ['I really enjoyed the loaded corn chips'] }),
          ),
        ),
        payee: v.pipe(
          v.string(),
          v.description('The payee/merchant of the transaction.'),
          v.metadata({ examples: ['Tex Otago'] }),
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
