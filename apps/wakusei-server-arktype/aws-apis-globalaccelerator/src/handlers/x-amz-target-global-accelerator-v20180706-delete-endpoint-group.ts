import { os } from '@orpc/server'
import { DeleteEndpointGroupRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
    description: 'Delete an endpoint group from a listener.',
    successDescription: 'Success',
  })
  .input(DeleteEndpointGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
