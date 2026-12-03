import { os } from '@orpc/server'
import {
  DeleteLicenseConfigurationRequestSchema,
  DeleteLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
    description:
      '<p>Deletes the specified license configuration.</p> <p>You cannot delete a license configuration that is in use.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLicenseConfigurationRequestSchema)
  .output(DeleteLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
