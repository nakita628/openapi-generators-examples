import { os } from '@orpc/server'
import { DeleteRetentionConfigurationRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteRetentionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
    description: 'Deletes the retention configuration.',
    successDescription: 'Success',
  })
  .input(DeleteRetentionConfigurationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
