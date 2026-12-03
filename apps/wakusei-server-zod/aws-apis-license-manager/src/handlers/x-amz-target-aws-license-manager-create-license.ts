import { os } from '@orpc/server'
import { CreateLicenseRequestSchema, CreateLicenseResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCreateLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
    description: 'Creates a license.',
    successDescription: 'Success',
  })
  .input(CreateLicenseRequestSchema)
  .output(CreateLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
