import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const productSummaryRouter = t.router({
  getProductSummarySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspect_filter: Schema.optionalKey(Schema.String),
          category_ids: Schema.optionalKey(Schema.String),
          fieldgroups: Schema.optionalKey(Schema.String),
          gtin: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          mpn: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
