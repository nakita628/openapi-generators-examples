import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PricingCountryResponseSchema } from '../components'

const t = initTRPC.create()

export const getPricingRouter = t.router({
  getGetPricingOutboundType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          api_key: Schema.String,
          api_secret: Schema.String,
          country: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PricingCountryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
