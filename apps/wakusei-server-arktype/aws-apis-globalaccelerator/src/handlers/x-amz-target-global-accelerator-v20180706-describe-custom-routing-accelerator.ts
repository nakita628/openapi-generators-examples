import { os } from '@orpc/server'
import {
  DescribeCustomRoutingAcceleratorRequestSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    description: 'Describe a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(DescribeCustomRoutingAcceleratorRequestSchema)
  .output(DescribeCustomRoutingAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
