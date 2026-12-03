import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaxRatesSchema } from '../components'

const t = initTRPC.create()

export const TaxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    .input(z.object({ TaxType: z.string() }))
    .output(TaxRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
