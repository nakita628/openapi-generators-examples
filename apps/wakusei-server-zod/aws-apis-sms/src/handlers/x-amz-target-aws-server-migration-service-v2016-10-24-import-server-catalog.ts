import { os } from '@orpc/server'
import { ImportServerCatalogRequestSchema, ImportServerCatalogResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    description:
      '<p>Gathers a complete list of on-premises servers. Connectors must be installed and monitoring all servers to import.</p> <p>This call returns immediately, but might take additional time to retrieve all the servers.</p>',
    successDescription: 'Success',
  })
  .input(ImportServerCatalogRequestSchema)
  .output(ImportServerCatalogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
