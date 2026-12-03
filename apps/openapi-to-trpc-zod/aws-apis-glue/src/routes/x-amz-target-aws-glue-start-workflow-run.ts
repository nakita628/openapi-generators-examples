import { initTRPC, TRPCError } from '@trpc/server'
import { StartWorkflowRunRequestSchema, StartWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueStartWorkflowRun: t.procedure
    .input(StartWorkflowRunRequestSchema)
    .output(StartWorkflowRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
