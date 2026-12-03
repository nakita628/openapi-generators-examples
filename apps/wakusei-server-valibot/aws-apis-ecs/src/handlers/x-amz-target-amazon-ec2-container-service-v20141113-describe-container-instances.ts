import { os } from '@orpc/server'
import {
  DescribeContainerInstancesRequestSchema,
  DescribeContainerInstancesResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeContainerInstances',
    description:
      'Describes one or more container instances. Returns metadata about each container instance requested.',
    successDescription: 'Success',
  })
  .input(DescribeContainerInstancesRequestSchema)
  .output(DescribeContainerInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
