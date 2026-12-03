import { os } from '@orpc/server'
import {
  UpdateServiceSettingsRequestSchema,
  UpdateServiceSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerUpdateServiceSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
    description: 'Updates License Manager settings for the current Region.',
    successDescription: 'Success',
  })
  .input(UpdateServiceSettingsRequestSchema)
  .output(UpdateServiceSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
