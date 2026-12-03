import { os } from '@orpc/server'
import {
  GetLicenseConversionTaskRequestSchema,
  GetLicenseConversionTaskResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerGetLicenseConversionTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
    description: 'Gets information about the specified license type conversion task.',
    successDescription: 'Success',
  })
  .input(GetLicenseConversionTaskRequestSchema)
  .output(GetLicenseConversionTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
