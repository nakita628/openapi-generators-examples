import { os } from '@orpc/server'
import { DescribeAlgorithmRequestSchema, DescribeAlgorithmResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeAlgorithm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
    description: 'Describes the given algorithm.',
    successDescription: 'Success',
  })
  .input(DescribeAlgorithmRequestSchema)
  .output(DescribeAlgorithmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
