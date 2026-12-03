import { os } from '@orpc/server'
import { RemoveCustomRoutingEndpointsRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    description: 'Remove endpoints from a custom routing accelerator.',
    successDescription: 'Success',
  })
  .input(RemoveCustomRoutingEndpointsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
