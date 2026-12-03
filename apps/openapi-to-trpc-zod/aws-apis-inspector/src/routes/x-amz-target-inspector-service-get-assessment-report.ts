import { initTRPC, TRPCError } from '@trpc/server'
import { GetAssessmentReportRequestSchema, GetAssessmentReportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetAssessmentReportRouter = t.router({
  postXAmzTargetInspectorServiceGetAssessmentReport: t.procedure
    .input(GetAssessmentReportRequestSchema)
    .output(GetAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
