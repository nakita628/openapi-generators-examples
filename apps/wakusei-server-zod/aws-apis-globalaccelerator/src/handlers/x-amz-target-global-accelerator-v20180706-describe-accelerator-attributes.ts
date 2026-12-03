import { os } from '@orpc/server'
import {
  DescribeAcceleratorAttributesRequestSchema,
  DescribeAcceleratorAttributesResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    description: 'Describe the attributes of an accelerator. ',
    successDescription: 'Success',
  })
  .input(DescribeAcceleratorAttributesRequestSchema)
  .output(DescribeAcceleratorAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
