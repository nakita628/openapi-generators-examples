import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionRouter = t.router({
  getPromotion: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        marketplace_id: v.string(),
        offset: v.optional(v.string()),
        promotion_status: v.optional(v.string()),
        promotion_type: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(PromotionsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionPromotionIdGetListingSet: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        promotion_id: v.string(),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(ItemsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdPause: t.procedure
    .input(v.object({ promotion_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdResume: t.procedure
    .input(v.object({ promotion_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
