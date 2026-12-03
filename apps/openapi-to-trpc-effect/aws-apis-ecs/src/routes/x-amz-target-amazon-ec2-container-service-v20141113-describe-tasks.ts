import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTasksRequestSchema, DescribeTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasksRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTasksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTasksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
