import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountBankDetailsItemsSchema, AccountSchema, AccountsSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.output(AccountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBankDetails: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(AccountBankDetailsItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
