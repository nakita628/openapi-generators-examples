import { os } from '@orpc/server'
import { DeleteLicenseRequestSchema, DeleteLicenseResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerDeleteLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
    description: 'Deletes the specified license.',
    successDescription: 'Success',
  })
  .input(DeleteLicenseRequestSchema)
  .output(DeleteLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
