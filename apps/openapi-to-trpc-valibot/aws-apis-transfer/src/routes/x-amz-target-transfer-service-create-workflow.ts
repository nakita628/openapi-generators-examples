import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkflowRequestSchema, CreateWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateWorkflowRouter = t.router({
  postXAmzTargetTransferServiceCreateWorkflow: t.procedure
    .input(CreateWorkflowRequestSchema)
    .output(CreateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
