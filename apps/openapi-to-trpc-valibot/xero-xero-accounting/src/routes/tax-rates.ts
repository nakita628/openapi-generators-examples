import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaxRatesSchema } from '../components'

const t = initTRPC.create()

export const TaxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(v.partial(v.object({ where: v.string(), order: v.string() })))
    .output(TaxRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxRates: t.procedure
    .input(TaxRatesSchema)
    .output(TaxRatesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxRates: t.procedure
    .input(TaxRatesSchema)
    .output(TaxRatesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRatesTaxType: t.procedure
    .input(v.object({ TaxType: v.string() }))
    .output(TaxRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
