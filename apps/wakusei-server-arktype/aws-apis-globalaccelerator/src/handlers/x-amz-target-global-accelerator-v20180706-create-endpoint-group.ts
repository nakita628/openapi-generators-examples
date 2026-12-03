import { os } from '@orpc/server'
import { CreateEndpointGroupRequestSchema, CreateEndpointGroupResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
    description:
      'Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint.',
    successDescription: 'Success',
  })
  .input(CreateEndpointGroupRequestSchema)
  .output(CreateEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
