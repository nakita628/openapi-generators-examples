import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionRouter = t.router({
  getPromotion: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        marketplace_id: z.string(),
        offset: z.string().exactOptional(),
        promotion_status: z.string().exactOptional(),
        promotion_type: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PromotionsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionPromotionIdGetListingSet: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        promotion_id: z.string(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(ItemsPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdPause: t.procedure
    .input(z.object({ promotion_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionPromotionIdResume: t.procedure
    .input(z.object({ promotion_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
