import { os } from '@orpc/server'
import {
  DescribeDefaultParametersRequestSchema,
  DescribeDefaultParametersResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3DescribeDefaultParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
    description: 'Returns the default system parameter information for the DAX caching software.',
    successDescription: 'Success',
  })
  .input(DescribeDefaultParametersRequestSchema)
  .output(DescribeDefaultParametersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
