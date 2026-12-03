import { os } from '@orpc/server'
import {
  UpdateCustomRoutingListenerRequestSchema,
  UpdateCustomRoutingListenerResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    description: 'Update a listener for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(UpdateCustomRoutingListenerRequestSchema)
  .output(UpdateCustomRoutingListenerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
