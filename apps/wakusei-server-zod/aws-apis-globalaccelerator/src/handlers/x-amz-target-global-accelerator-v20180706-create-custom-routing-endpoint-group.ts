import { os } from '@orpc/server'
import {
  CreateCustomRoutingEndpointGroupRequestSchema,
  CreateCustomRoutingEndpointGroupResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    description:
      'Create an endpoint group for the specified listener for a custom routing accelerator. An endpoint group is a collection of endpoints in one Amazon Web Services Region. ',
    successDescription: 'Success',
  })
  .input(CreateCustomRoutingEndpointGroupRequestSchema)
  .output(CreateCustomRoutingEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
