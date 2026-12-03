import { os } from '@orpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3UpdateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
    description:
      'Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values.',
    successDescription: 'Success',
  })
  .input(UpdateClusterRequestSchema)
  .output(UpdateClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
