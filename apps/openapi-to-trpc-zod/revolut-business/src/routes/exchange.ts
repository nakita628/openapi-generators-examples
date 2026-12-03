import { initTRPC, TRPCError } from '@trpc/server'
import { ExchangeRequestSchema, ExchangeResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeRouter = t.router({
  postExchange: t.procedure
    .input(ExchangeRequestSchema)
    .output(ExchangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
