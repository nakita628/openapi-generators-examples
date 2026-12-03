import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEndpointsRequestSchema, DescribeEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeEndpointsRouter = t.router({
  postXAmzTargetTimestream20181101DescribeEndpoints: t.procedure
    .input(DescribeEndpointsRequestSchema)
    .output(DescribeEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
