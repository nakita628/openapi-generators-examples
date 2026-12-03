import { os } from '@orpc/server'
import { ImportCatalogToGlueRequestSchema, ImportCatalogToGlueResponseSchema } from '../components'

export const postXAmzTargetAWSGlueImportCatalogToGlue = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
    description: 'Imports an existing Amazon Athena Data Catalog to Glue.',
    successDescription: 'Success',
  })
  .input(ImportCatalogToGlueRequestSchema)
  .output(ImportCatalogToGlueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
