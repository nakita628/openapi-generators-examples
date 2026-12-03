import { os } from '@orpc/server'
import { GetLicenseRequestSchema, GetLicenseResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerGetLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetLicense',
    description: 'Gets detailed information about the specified license.',
    successDescription: 'Success',
  })
  .input(GetLicenseRequestSchema)
  .output(GetLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
