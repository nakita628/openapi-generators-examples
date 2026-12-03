import { os } from '@orpc/server'
import {
  GetCatalogImportStatusRequestSchema,
  GetCatalogImportStatusResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetCatalogImportStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
    description: 'Retrieves the status of a migration operation.',
    successDescription: 'Success',
  })
  .input(GetCatalogImportStatusRequestSchema)
  .output(GetCatalogImportStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
