import { os } from '@orpc/server'
import { DescribeListenerRequestSchema, DescribeListenerResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
    description: 'Describe a listener. ',
    successDescription: 'Success',
  })
  .input(DescribeListenerRequestSchema)
  .output(DescribeListenerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
