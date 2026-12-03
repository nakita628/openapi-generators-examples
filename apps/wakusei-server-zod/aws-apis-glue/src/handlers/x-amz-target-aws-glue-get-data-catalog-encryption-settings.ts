import { os } from '@orpc/server'
import {
  GetDataCatalogEncryptionSettingsRequestSchema,
  GetDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDataCatalogEncryptionSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataCatalogEncryptionSettings',
    description: 'Retrieves the security configuration for a specified catalog.',
    successDescription: 'Success',
  })
  .input(GetDataCatalogEncryptionSettingsRequestSchema)
  .output(GetDataCatalogEncryptionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
