import { os } from '@orpc/server'
import { ListAppsRequestSchema, ListAppsResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024ListApps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
    description: 'Retrieves summaries for all applications.',
    successDescription: 'Success',
  })
  .input(ListAppsRequestSchema)
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
