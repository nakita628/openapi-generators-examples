import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PricingCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const getFullPricingRouter = t.router({
  getGetFullPricingOutboundType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String, api_key: Schema.String, api_secret: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PricingCountriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
