import { os } from '@orpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCluster',
    description: 'Updates the cluster.',
    successDescription: 'Success',
  })
  .input(UpdateClusterRequestSchema)
  .output(UpdateClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
