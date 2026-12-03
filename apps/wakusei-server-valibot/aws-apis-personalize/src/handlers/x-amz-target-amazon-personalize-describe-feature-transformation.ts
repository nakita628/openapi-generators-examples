import { os } from '@orpc/server'
import {
  DescribeFeatureTransformationRequestSchema,
  DescribeFeatureTransformationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeFeatureTransformation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
    description: 'Describes the given feature transformation.',
    successDescription: 'Success',
  })
  .input(DescribeFeatureTransformationRequestSchema)
  .output(DescribeFeatureTransformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
