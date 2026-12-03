import { initTRPC, TRPCError } from '@trpc/server'
import { CashOutInfoSchema, CashOutSchema } from '../components'

const t = initTRPC.create()

export const cashoutsRouter = t.router({
  postCashouts: t.procedure
    .input(CashOutInfoSchema)
    .output(CashOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
