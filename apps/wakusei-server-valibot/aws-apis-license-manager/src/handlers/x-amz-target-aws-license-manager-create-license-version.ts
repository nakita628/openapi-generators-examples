import { os } from '@orpc/server'
import {
  CreateLicenseVersionRequestSchema,
  CreateLicenseVersionResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerCreateLicenseVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
    description: 'Creates a new version of the specified license.',
    successDescription: 'Success',
  })
  .input(CreateLicenseVersionRequestSchema)
  .output(CreateLicenseVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
