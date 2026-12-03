import { os } from '@orpc/server'
import {
  PutDataCatalogEncryptionSettingsRequestSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGluePutDataCatalogEncryptionSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
    description:
      'Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter.',
    successDescription: 'Success',
  })
  .input(PutDataCatalogEncryptionSettingsRequestSchema)
  .output(PutDataCatalogEncryptionSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
