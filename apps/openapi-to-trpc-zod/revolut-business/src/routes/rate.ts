import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencySchema, ExchangeRateResponseSchema } from '../components'

const t = initTRPC.create()

export const rateRouter = t.router({
  getRate: t.procedure
    .input(
      z.object({
        from: CurrencySchema,
        amount: z.number().default(1).exactOptional(),
        to: CurrencySchema,
      }),
    )
    .output(ExchangeRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
