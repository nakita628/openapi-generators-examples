import { os } from '@orpc/server'
import {
  ExtendLicenseConsumptionRequestSchema,
  ExtendLicenseConsumptionResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerExtendLicenseConsumption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
    description: 'Extends the expiration date for license consumption.',
    successDescription: 'Success',
  })
  .input(ExtendLicenseConsumptionRequestSchema)
  .output(ExtendLicenseConsumptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
