import { initTRPC, TRPCError } from '@trpc/server'
import {
  AccountsBalanceGetRequestSchema,
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsGet: t.procedure
    .input(AccountsGetRequestSchema)
    .output(AccountsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsBalanceGet: t.procedure
    .input(AccountsBalanceGetRequestSchema)
    .output(AccountsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
