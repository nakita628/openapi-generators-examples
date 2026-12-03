import { os } from '@orpc/server'
import { ImportAppCatalogRequestSchema, ImportAppCatalogResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    description: 'Allows application import from Migration Hub.',
    successDescription: 'Success',
  })
  .input(ImportAppCatalogRequestSchema)
  .output(ImportAppCatalogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
