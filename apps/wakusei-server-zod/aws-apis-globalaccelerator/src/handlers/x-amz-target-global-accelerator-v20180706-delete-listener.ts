import { os } from '@orpc/server'
import { DeleteListenerRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DeleteListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
    description: 'Delete a listener from an accelerator.',
    successDescription: 'Success',
  })
  .input(DeleteListenerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
