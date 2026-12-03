import { os } from '@orpc/server'
import {
  UpdateCustomRoutingAcceleratorRequestSchema,
  UpdateCustomRoutingAcceleratorResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    description: 'Update a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(UpdateCustomRoutingAcceleratorRequestSchema)
  .output(UpdateCustomRoutingAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
