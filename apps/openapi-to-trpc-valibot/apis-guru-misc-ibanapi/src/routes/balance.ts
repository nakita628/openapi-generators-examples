import { initTRPC, TRPCError } from '@trpc/server'
import { BalanceResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure.output(BalanceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
