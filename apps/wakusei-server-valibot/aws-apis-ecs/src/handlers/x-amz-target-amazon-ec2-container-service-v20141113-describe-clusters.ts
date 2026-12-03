import { os } from '@orpc/server'
import { DescribeClustersRequestSchema, DescribeClustersResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeClusters',
    description: 'Describes one or more of your clusters.',
    successDescription: 'Success',
  })
  .input(DescribeClustersRequestSchema)
  .output(DescribeClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
