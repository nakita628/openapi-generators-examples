import { os } from '@orpc/server'
import {
  CreateCustomRoutingListenerRequestSchema,
  CreateCustomRoutingListenerResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    description:
      'Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. ',
    successDescription: 'Success',
  })
  .input(CreateCustomRoutingListenerRequestSchema)
  .output(CreateCustomRoutingListenerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
