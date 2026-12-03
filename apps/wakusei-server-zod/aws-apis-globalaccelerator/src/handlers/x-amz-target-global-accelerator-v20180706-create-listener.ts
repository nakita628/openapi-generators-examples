import { os } from '@orpc/server'
import { CreateListenerRequestSchema, CreateListenerResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
    description:
      'Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. ',
    successDescription: 'Success',
  })
  .input(CreateListenerRequestSchema)
  .output(CreateListenerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
