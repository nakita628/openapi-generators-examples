import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PromotionsReportPagedCollectionSchema } from '../components'

const t = initTRPC.create()

export const promotionReportRouter = t.router({
  getPromotionReport: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        marketplace_id: z.string(),
        offset: z.string().exactOptional(),
        promotion_status: z.string().exactOptional(),
        promotion_type: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PromotionsReportPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
