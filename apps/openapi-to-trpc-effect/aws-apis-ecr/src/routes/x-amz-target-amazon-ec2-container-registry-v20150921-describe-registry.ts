import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRegistryRequestSchema, DescribeRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRegistryRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
