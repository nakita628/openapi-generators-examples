import { os } from '@orpc/server'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3CreateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
    description:
      'Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.',
    successDescription: 'Success',
  })
  .input(CreateClusterRequestSchema)
  .output(CreateClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
