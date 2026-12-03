import { initTRPC, TRPCError } from '@trpc/server'
import { GetWorkflowRequestSchema, GetWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflow: t.procedure
    .input(GetWorkflowRequestSchema)
    .output(GetWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
