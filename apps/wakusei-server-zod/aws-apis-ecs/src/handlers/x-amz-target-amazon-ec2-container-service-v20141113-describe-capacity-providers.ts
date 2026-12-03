import { os } from '@orpc/server'
import {
  DescribeCapacityProvidersRequestSchema,
  DescribeCapacityProvidersResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders',
    description: 'Describes one or more of your capacity providers.',
    successDescription: 'Success',
  })
  .input(DescribeCapacityProvidersRequestSchema)
  .output(DescribeCapacityProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
