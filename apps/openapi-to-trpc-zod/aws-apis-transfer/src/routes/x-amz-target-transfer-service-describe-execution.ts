import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExecutionRequestSchema, DescribeExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeExecutionRouter = t.router({
  postXAmzTargetTransferServiceDescribeExecution: t.procedure
    .input(DescribeExecutionRequestSchema)
    .output(DescribeExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
