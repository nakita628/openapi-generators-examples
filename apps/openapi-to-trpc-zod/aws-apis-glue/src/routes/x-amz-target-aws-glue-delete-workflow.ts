import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkflowRequestSchema, DeleteWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteWorkflowRouter = t.router({
  postXAmzTargetAWSGlueDeleteWorkflow: t.procedure
    .input(DeleteWorkflowRequestSchema)
    .output(DeleteWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
