import { os } from '@orpc/server'
import {
  DescribeDeliveryChannelStatusRequestSchema,
  DescribeDeliveryChannelStatusResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
    description:
      '<p>Returns the current status of the specified delivery channel. If a delivery channel is not specified, this action returns the current status of all delivery channels associated with the account.</p> <note> <p>Currently, you can specify only one delivery channel per region in your account.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeDeliveryChannelStatusRequestSchema)
  .output(DescribeDeliveryChannelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
