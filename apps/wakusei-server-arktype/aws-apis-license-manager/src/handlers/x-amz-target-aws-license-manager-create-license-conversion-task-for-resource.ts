import { os } from '@orpc/server'
import {
  CreateLicenseConversionTaskForResourceRequestSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    description: 'Creates a new license conversion task.',
    successDescription: 'Success',
  })
  .input(CreateLicenseConversionTaskForResourceRequestSchema)
  .output(CreateLicenseConversionTaskForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
