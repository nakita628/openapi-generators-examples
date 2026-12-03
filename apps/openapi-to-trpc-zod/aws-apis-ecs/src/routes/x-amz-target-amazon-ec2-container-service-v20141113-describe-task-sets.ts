import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTaskSetsRequestSchema, DescribeTaskSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSets: t.procedure
    .input(DescribeTaskSetsRequestSchema)
    .output(DescribeTaskSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
