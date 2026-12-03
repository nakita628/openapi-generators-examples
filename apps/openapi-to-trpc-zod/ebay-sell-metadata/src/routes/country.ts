import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SalesTaxJurisdictionsSchema } from '../components'

const t = initTRPC.create()

export const countryRouter = t.router({
  getCountryCountryCodeSalesTaxJurisdiction: t.procedure
    .input(z.object({ countryCode: z.string() }))
    .output(SalesTaxJurisdictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
