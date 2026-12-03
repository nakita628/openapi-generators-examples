import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrenciesSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const CurrenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(v.partial(v.object({ where: v.string(), order: v.string() })))
    .output(CurrenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurrencies: t.procedure
    .input(CurrencySchema)
    .output(CurrenciesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
