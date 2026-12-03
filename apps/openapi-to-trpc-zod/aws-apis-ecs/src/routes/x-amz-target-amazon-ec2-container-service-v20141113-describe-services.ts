import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeServicesRequestSchema, DescribeServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServices: t.procedure
    .input(DescribeServicesRequestSchema)
    .output(DescribeServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
