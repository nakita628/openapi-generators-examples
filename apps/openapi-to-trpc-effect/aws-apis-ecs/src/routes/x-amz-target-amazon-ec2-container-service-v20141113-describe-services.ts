import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeServicesRequestSchema, DescribeServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeServicesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServices: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeServicesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeServicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
