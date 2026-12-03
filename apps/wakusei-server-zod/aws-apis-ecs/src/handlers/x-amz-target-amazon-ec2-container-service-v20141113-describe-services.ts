import { os } from '@orpc/server'
import { DescribeServicesRequestSchema, DescribeServicesResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeServices',
    description: 'Describes the specified services running in your cluster.',
    successDescription: 'Success',
  })
  .input(DescribeServicesRequestSchema)
  .output(DescribeServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
