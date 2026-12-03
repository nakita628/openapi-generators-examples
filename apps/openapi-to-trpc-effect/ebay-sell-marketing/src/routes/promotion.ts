import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionRouter = t.router({
  getPromotion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          marketplace_id: Schema.String,
          offset: Schema.optionalKey(Schema.String),
          promotion_status: Schema.optionalKey(Schema.String),
          promotion_type: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionsPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionPromotionIdGetListingSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          promotion_id: Schema.String,
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemsPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
