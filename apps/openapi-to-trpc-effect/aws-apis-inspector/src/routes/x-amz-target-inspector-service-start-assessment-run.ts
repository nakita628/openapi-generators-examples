import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartAssessmentRunRequestSchema, StartAssessmentRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceStartAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceStartAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartAssessmentRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartAssessmentRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
