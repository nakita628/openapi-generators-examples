import { os } from '@orpc/server'
import { DeleteCustomRoutingEndpointGroupRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    description: 'Delete an endpoint group from a listener for a custom routing accelerator.',
    successDescription: 'Success',
  })
  .input(DeleteCustomRoutingEndpointGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
