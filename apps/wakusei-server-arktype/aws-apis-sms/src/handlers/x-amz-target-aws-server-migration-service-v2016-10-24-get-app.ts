import { os } from '@orpc/server'
import { GetAppRequestSchema, GetAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
    description: 'Retrieve information about the specified application.',
    successDescription: 'Success',
  })
  .input(GetAppRequestSchema)
  .output(GetAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
