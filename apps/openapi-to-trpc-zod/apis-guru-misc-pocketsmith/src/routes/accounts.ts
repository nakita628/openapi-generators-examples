import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        currency_code: z
          .string()
          .meta({ description: 'A new currency code for the account.', examples: ['NZD'] })
          .exactOptional(),
        is_net_worth: z
          .boolean()
          .meta({ description: 'Whether the account is a net worth account.', examples: [false] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the account.', examples: ['Savings'] })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The type of the account.', examples: ['bank'] })
          .exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsIdTransactions: t.procedure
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
})
