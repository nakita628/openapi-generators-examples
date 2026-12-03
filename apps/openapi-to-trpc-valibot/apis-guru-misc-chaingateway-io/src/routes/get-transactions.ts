import { initTRPC, TRPCError } from '@trpc/server'
import { GetTransactionsRequestSchema, GetTransactionsSchema } from '../components'

const t = initTRPC.create()

export const getTransactionsRouter = t.router({
  postGetTransactions: t.procedure
    .input(GetTransactionsRequestSchema)
    .output(GetTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
