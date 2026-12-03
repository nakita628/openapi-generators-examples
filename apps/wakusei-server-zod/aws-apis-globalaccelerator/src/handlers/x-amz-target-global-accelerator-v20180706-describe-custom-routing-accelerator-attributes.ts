import { os } from '@orpc/server'
import {
  DescribeCustomRoutingAcceleratorAttributesRequestSchema,
  DescribeCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    description: 'Describe the attributes of a custom routing accelerator. ',
    successDescription: 'Success',
  })
  .input(DescribeCustomRoutingAcceleratorAttributesRequestSchema)
  .output(DescribeCustomRoutingAcceleratorAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
