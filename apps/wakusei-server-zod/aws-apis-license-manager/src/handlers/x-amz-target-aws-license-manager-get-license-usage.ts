import { os } from '@orpc/server'
import { GetLicenseUsageRequestSchema, GetLicenseUsageResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerGetLicenseUsage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
    description: 'Gets detailed information about the usage of the specified license.',
    successDescription: 'Success',
  })
  .input(GetLicenseUsageRequestSchema)
  .output(GetLicenseUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
