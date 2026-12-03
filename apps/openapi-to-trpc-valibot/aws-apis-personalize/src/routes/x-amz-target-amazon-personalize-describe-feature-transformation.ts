import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFeatureTransformationRequestSchema,
  DescribeFeatureTransformationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeFeatureTransformationRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeFeatureTransformation: t.procedure
    .input(DescribeFeatureTransformationRequestSchema)
    .output(DescribeFeatureTransformationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
