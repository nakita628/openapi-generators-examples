import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTaskSetsRequestSchema, DescribeTaskSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSetsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSets: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTaskSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTaskSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
