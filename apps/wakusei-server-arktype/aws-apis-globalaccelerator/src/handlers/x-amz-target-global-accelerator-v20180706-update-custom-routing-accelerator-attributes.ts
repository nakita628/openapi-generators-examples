import { os } from '@orpc/server'
import {
  UpdateCustomRoutingAcceleratorAttributesRequestSchema,
  UpdateCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    description: 'Update the attributes for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(UpdateCustomRoutingAcceleratorAttributesRequestSchema)
  .output(UpdateCustomRoutingAcceleratorAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
