import { initTRPC, TRPCError } from '@trpc/server'
import { GetExchangeRateRequestSchema, GetExchangeRateSchema } from '../components'

const t = initTRPC.create()

export const getExchangeRateRouter = t.router({
  postGetExchangeRate: t.procedure
    .input(GetExchangeRateRequestSchema)
    .output(GetExchangeRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
