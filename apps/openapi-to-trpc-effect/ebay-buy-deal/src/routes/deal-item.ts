import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DealItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const dealItemRouter = t.router({
  getDealItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_ids: Schema.optionalKey(Schema.String),
          commissionable: Schema.optionalKey(Schema.String),
          delivery_country: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealItemSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
