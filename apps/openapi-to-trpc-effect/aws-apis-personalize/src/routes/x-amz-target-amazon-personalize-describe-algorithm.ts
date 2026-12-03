import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAlgorithmRequestSchema, DescribeAlgorithmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeAlgorithmRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeAlgorithm: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAlgorithmRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAlgorithmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
