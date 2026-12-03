import { os } from '@orpc/server'
import {
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    description: 'Lists the license configuration operations that failed.',
    successDescription: 'Success',
  })
  .input(ListFailuresForLicenseConfigurationOperationsRequestSchema)
  .output(ListFailuresForLicenseConfigurationOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
