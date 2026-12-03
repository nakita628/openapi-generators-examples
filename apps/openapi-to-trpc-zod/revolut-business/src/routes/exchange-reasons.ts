import { initTRPC, TRPCError } from '@trpc/server'
import { ExchangeReasonsSchema } from '../components'

const t = initTRPC.create()

export const exchangeReasonsRouter = t.router({
  getExchangeReasons: t.procedure.output(ExchangeReasonsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
