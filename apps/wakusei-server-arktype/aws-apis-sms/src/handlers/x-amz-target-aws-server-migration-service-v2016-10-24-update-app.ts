import { os } from '@orpc/server'
import { UpdateAppRequestSchema, UpdateAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024UpdateApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
    description: 'Updates the specified application.',
    successDescription: 'Success',
  })
  .input(UpdateAppRequestSchema)
  .output(UpdateAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
