import { os } from '@orpc/server'
import { DeleteClusterRequestSchema, DeleteClusterResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3DeleteCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DeleteCluster',
    description:
      'Deletes a previously provisioned DAX cluster. <i>DeleteCluster</i> deletes all associated nodes, node endpoints and the DAX cluster itself. When you receive a successful response from this action, DAX immediately begins deleting the cluster; you cannot cancel or revert this action.',
    successDescription: 'Success',
  })
  .input(DeleteClusterRequestSchema)
  .output(DeleteClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
