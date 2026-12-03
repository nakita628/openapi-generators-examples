import { os } from '@orpc/server'
import { DeleteCustomRoutingListenerRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    description: 'Delete a listener for a custom routing accelerator.',
    successDescription: 'Success',
  })
  .input(DeleteCustomRoutingListenerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
