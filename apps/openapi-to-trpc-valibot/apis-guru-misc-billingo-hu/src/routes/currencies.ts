import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationRateSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(v.object({ from: CurrencySchema, to: CurrencySchema }))
    .output(ConversationRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
