import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEndpointsRequestSchema, DescribeEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeEndpointsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeEndpoints: t.procedure
    .input(DescribeEndpointsRequestSchema)
    .output(DescribeEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
