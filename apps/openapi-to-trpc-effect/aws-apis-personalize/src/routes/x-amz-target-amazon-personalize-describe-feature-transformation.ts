import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFeatureTransformationRequestSchema,
  DescribeFeatureTransformationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeFeatureTransformationRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeFeatureTransformation: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFeatureTransformationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFeatureTransformationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
