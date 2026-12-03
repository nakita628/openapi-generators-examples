import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PromotionsReportPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionReportRouter = t.router({
  getPromotionReport: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        marketplace_id: v.string(),
        offset: v.optional(v.string()),
        promotion_status: v.optional(v.string()),
        promotion_type: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(PromotionsReportPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
