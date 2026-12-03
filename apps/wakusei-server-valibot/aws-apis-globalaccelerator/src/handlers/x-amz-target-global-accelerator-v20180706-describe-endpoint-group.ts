import { os } from '@orpc/server'
import {
  DescribeEndpointGroupRequestSchema,
  DescribeEndpointGroupResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    description: 'Describe an endpoint group. ',
    successDescription: 'Success',
  })
  .input(DescribeEndpointGroupRequestSchema)
  .output(DescribeEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
