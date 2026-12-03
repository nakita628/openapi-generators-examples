import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const openaiRouter = t.router({
  getOpenaiDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpenaiSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          price_min: Schema.optionalKey(Schema.Number),
          price_max: Schema.optionalKey(Schema.Number),
          similar_to_id: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
