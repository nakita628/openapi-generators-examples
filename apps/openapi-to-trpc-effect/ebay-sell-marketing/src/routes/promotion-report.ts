import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PromotionsReportPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionReportRouter = t.router({
  getPromotionReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          marketplace_id: Schema.String,
          offset: Schema.optionalKey(Schema.String),
          promotion_status: Schema.optionalKey(Schema.String),
          promotion_type: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionsReportPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
