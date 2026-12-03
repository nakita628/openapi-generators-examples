import { os } from '@orpc/server'
import {
  ListUsageForLicenseConfigurationRequestSchema,
  ListUsageForLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    description:
      'Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration.',
    successDescription: 'Success',
  })
  .input(ListUsageForLicenseConfigurationRequestSchema)
  .output(ListUsageForLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
