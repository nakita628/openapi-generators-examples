import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        currency_code: v.optional(
          v.pipe(
            v.string(),
            v.description('A new currency code for the account.'),
            v.metadata({ examples: ['NZD'] }),
          ),
        ),
        is_net_worth: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the account is a net worth account.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the account.'),
            v.metadata({ examples: ['Savings'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'bank',
              'credits',
              'cash',
              'loans',
              'mortgage',
              'stocks',
              'vehicle',
              'property',
              'insurance',
              'other_asset',
              'other_liability',
            ]),
            v.description('The type of the account.'),
            v.metadata({ examples: ['bank'] }),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsIdTransactions: t.procedure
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
})
