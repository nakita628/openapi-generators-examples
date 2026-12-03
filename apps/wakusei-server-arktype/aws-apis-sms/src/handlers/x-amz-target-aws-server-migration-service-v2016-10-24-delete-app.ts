import { os } from '@orpc/server'
import { DeleteAppRequestSchema, DeleteAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
    description:
      'Deletes the specified application. Optionally deletes the launched stack associated with the application and all Server Migration Service replication jobs for servers in the application.',
    successDescription: 'Success',
  })
  .input(DeleteAppRequestSchema)
  .output(DeleteAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
