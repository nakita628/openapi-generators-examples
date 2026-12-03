import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SalesTaxJurisdictionsSchema } from '../components'

const t = initTRPC.create()

export const countryRouter = t.router({
  getCountryCountryCodeSalesTaxJurisdiction: t.procedure
    .input(v.object({ countryCode: v.string() }))
    .output(SalesTaxJurisdictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
