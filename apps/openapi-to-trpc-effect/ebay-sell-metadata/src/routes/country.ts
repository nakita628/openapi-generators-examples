import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SalesTaxJurisdictionsSchema } from '../components'

const t = initTRPC.create()

export const countryRouter = t.router({
  getCountryCountryCodeSalesTaxJurisdiction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ countryCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(SalesTaxJurisdictionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
