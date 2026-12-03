import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeContainerInstancesRequestSchema,
  DescribeContainerInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstances: t.procedure
      .input(DescribeContainerInstancesRequestSchema)
      .output(DescribeContainerInstancesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
