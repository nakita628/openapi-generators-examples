import { os } from '@orpc/server'
import {
  DescribeEventTrackerRequestSchema,
  DescribeEventTrackerResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeEventTracker = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeEventTracker',
    description:
      'Describes an event tracker. The response includes the <code>trackingId</code> and <code>status</code> of the event tracker. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
    successDescription: 'Success',
  })
  .input(DescribeEventTrackerRequestSchema)
  .output(DescribeEventTrackerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
