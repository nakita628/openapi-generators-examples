import { os } from '@orpc/server'
import {
  CreateReturnShippingLabelRequestSchema,
  CreateReturnShippingLabelResultSchema,
} from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    description:
      'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
    successDescription: 'Success',
  })
  .input(CreateReturnShippingLabelRequestSchema)
  .output(CreateReturnShippingLabelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
