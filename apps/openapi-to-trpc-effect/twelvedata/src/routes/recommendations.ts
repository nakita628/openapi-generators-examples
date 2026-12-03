import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRecommendations200ResponseSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRecommendations200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
