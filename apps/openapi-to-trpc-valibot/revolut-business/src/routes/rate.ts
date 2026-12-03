import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencySchema, ExchangeRateResponseSchema } from '../components'

const t = initTRPC.create()

export const rateRouter = t.router({
  getRate: t.procedure
    .input(
      v.object({ from: CurrencySchema, amount: v.optional(v.number(), 1), to: CurrencySchema }),
    )
    .output(ExchangeRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
