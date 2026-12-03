import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCapacityProvidersRequestSchema,
  DescribeCapacityProvidersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersRouter = t.router(
  {
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders: t.procedure
      .input(DescribeCapacityProvidersRequestSchema)
      .output(DescribeCapacityProvidersResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
