import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SummaryReportResponseSchema } from '../components'

const t = initTRPC.create()

export const promotionSummaryReportRouter = t.router({
  getPromotionSummaryReport: t.procedure
    .input(v.object({ marketplace_id: v.string() }))
    .output(SummaryReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
