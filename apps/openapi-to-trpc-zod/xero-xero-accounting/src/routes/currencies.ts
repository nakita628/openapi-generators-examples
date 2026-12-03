import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrenciesSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const CurrenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
