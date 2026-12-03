import { os } from '@orpc/server'
import { UpdateEndpointGroupRequestSchema, UpdateEndpointGroupResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
    description:
      'Update an endpoint group. A resource must be valid and active when you add it as an endpoint.',
    successDescription: 'Success',
  })
  .input(UpdateEndpointGroupRequestSchema)
  .output(UpdateEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
