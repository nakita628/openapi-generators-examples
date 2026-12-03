import { os } from '@orpc/server'
import { CheckInLicenseRequestSchema, CheckInLicenseResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCheckInLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CheckInLicense',
    description: 'Checks in the specified license. Check in a license when it is no longer in use.',
    successDescription: 'Success',
  })
  .input(CheckInLicenseRequestSchema)
  .output(CheckInLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
