import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversationRateSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(z.object({ from: CurrencySchema, to: CurrencySchema }))
    .output(ConversationRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
