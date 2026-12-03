import { os } from '@orpc/server'
import { DescribeAcceleratorRequestSchema, DescribeAcceleratorResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
    description: 'Describe an accelerator. ',
    successDescription: 'Success',
  })
  .input(DescribeAcceleratorRequestSchema)
  .output(DescribeAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
