import { os } from '@orpc/server'
import {
  GetLicenseConfigurationRequestSchema,
  GetLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerGetLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
    description: 'Gets detailed information about the specified license configuration.',
    successDescription: 'Success',
  })
  .input(GetLicenseConfigurationRequestSchema)
  .output(GetLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
