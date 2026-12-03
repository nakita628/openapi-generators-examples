import { os } from '@orpc/server'
import { GetServiceSettingsRequestSchema, GetServiceSettingsResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerGetServiceSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
    description: 'Gets the License Manager settings for the current Region.',
    successDescription: 'Success',
  })
  .input(GetServiceSettingsRequestSchema)
  .output(GetServiceSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
