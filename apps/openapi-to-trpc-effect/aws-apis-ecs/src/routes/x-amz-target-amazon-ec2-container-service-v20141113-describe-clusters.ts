import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeClustersRequestSchema, DescribeClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClusters: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeClustersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeClustersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
