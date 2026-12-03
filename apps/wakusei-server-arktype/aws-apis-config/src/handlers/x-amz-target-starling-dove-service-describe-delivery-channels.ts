import { os } from '@orpc/server'
import {
  DescribeDeliveryChannelsRequestSchema,
  DescribeDeliveryChannelsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeDeliveryChannels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels',
    description:
      '<p>Returns details about the specified delivery channel. If a delivery channel is not specified, this action returns the details of all delivery channels associated with the account.</p> <note> <p>Currently, you can specify only one delivery channel per region in your account.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeDeliveryChannelsRequestSchema)
  .output(DescribeDeliveryChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
