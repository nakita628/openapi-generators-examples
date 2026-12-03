import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAssessmentReportRequestSchema, GetAssessmentReportResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetAssessmentReportRouter = t.router({
  postXAmzTargetInspectorServiceGetAssessmentReport: t.procedure
    .input(Schema.toStandardSchemaV1(GetAssessmentReportRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAssessmentReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
