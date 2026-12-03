import { os } from '@orpc/server'
import {
  ListLicenseConfigurationsRequestSchema,
  ListLicenseConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenseConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
    description: 'Lists the license configurations for your account.',
    successDescription: 'Success',
  })
  .input(ListLicenseConfigurationsRequestSchema)
  .output(ListLicenseConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
