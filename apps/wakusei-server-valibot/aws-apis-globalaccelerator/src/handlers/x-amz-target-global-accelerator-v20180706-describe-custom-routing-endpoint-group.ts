import { os } from '@orpc/server'
import {
  DescribeCustomRoutingEndpointGroupRequestSchema,
  DescribeCustomRoutingEndpointGroupResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    description: 'Describe an endpoint group for a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(DescribeCustomRoutingEndpointGroupRequestSchema)
  .output(DescribeCustomRoutingEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
