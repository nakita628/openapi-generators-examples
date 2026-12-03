import { os } from '@orpc/server'
import {
  CreateLongTermPricingRequestSchema,
  CreateLongTermPricingResultSchema,
} from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    description:
      'Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. ',
    successDescription: 'Success',
  })
  .input(CreateLongTermPricingRequestSchema)
  .output(CreateLongTermPricingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
