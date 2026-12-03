import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopAssessmentRunRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceStopAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceStopAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(StopAssessmentRunRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
