import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeParametersRequestSchema, DescribeParametersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeParametersRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeParametersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
