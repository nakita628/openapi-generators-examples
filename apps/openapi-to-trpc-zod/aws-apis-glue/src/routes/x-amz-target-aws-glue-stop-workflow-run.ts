import { initTRPC, TRPCError } from '@trpc/server'
import { StopWorkflowRunRequestSchema, StopWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueStopWorkflowRun: t.procedure
    .input(StopWorkflowRunRequestSchema)
    .output(StopWorkflowRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
