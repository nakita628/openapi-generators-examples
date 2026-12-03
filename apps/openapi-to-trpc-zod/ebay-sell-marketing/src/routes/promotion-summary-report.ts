import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SummaryReportResponseSchema } from '../components'

const t = initTRPC.create()

export const promotionSummaryReportRouter = t.router({
  getPromotionSummaryReport: t.procedure
    .input(z.object({ marketplace_id: z.string() }))
    .output(SummaryReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
