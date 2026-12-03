import { os } from '@orpc/server'
import {
  DescribeCustomRoutingListenerRequestSchema,
  DescribeCustomRoutingListenerResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    description: 'The description of a listener for a custom routing accelerator.',
    successDescription: 'Success',
  })
  .input(DescribeCustomRoutingListenerRequestSchema)
  .output(DescribeCustomRoutingListenerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
