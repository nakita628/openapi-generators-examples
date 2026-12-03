import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeWorkflowRequestSchema, DescribeWorkflowResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeWorkflowRouter = t.router({
  postXAmzTargetTransferServiceDescribeWorkflow: t.procedure
    .input(DescribeWorkflowRequestSchema)
    .output(DescribeWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
