import { os } from '@orpc/server'
import { DeleteServerCatalogRequestSchema, DeleteServerCatalogResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    description: 'Deletes all servers from your server catalog.',
    successDescription: 'Success',
  })
  .input(DeleteServerCatalogRequestSchema)
  .output(DeleteServerCatalogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
