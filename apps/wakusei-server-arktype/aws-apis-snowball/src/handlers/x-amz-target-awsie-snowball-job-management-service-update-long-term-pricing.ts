import { os } from '@orpc/server'
import {
  UpdateLongTermPricingRequestSchema,
  UpdateLongTermPricingResultSchema,
} from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    description: 'Updates the long-term pricing type.',
    successDescription: 'Success',
  })
  .input(UpdateLongTermPricingRequestSchema)
  .output(UpdateLongTermPricingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
