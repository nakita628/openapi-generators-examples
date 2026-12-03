import { os } from '@orpc/server'
import {
  UpdateClusterSettingsRequestSchema,
  UpdateClusterSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateClusterSettings',
    description: 'Modifies the settings to use for a cluster.',
    successDescription: 'Success',
  })
  .input(UpdateClusterSettingsRequestSchema)
  .output(UpdateClusterSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
