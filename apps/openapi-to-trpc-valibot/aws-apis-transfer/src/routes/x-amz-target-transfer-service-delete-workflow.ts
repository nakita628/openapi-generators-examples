import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkflowRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteWorkflowRouter = t.router({
  postXAmzTargetTransferServiceDeleteWorkflow: t.procedure
    .input(DeleteWorkflowRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
