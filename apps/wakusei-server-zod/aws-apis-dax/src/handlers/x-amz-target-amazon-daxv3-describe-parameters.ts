import { os } from '@orpc/server'
import { DescribeParametersRequestSchema, DescribeParametersResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3DescribeParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DescribeParameters',
    description: 'Returns the detailed parameter list for a particular parameter group.',
    successDescription: 'Success',
  })
  .input(DescribeParametersRequestSchema)
  .output(DescribeParametersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
