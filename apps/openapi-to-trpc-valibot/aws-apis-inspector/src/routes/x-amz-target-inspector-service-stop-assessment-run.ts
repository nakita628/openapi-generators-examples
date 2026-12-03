import { initTRPC, TRPCError } from '@trpc/server'
import { StopAssessmentRunRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceStopAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceStopAssessmentRun: t.procedure
    .input(StopAssessmentRunRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
