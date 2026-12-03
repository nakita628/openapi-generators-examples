import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SummaryReportResponseSchema } from '../components'

const t = initTRPC.create()

export const promotionSummaryReportRouter = t.router({
  getPromotionSummaryReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummaryReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
