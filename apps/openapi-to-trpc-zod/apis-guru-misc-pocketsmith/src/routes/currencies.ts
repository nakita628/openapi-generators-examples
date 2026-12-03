import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure.output(z.array(CurrencySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCurrenciesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
