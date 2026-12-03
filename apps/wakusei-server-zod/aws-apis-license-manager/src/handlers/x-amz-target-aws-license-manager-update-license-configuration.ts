import { os } from '@orpc/server'
import {
  UpdateLicenseConfigurationRequestSchema,
  UpdateLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
    description: 'Modifies the attributes of an existing license configuration.',
    successDescription: 'Success',
  })
  .input(UpdateLicenseConfigurationRequestSchema)
  .output(UpdateLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
