import { os } from '@orpc/server'
import { DeleteResourceConfigRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
    description:
      'Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. ',
    successDescription: 'Success',
  })
  .input(DeleteResourceConfigRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
