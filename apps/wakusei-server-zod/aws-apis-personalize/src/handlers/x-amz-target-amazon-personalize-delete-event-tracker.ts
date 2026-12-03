import { os } from '@orpc/server'
import { DeleteEventTrackerRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteEventTracker = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteEventTracker',
    description:
      'Deletes the event tracker. Does not delete the event-interactions dataset from the associated dataset group. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
    successDescription: 'Success',
  })
  .input(DeleteEventTrackerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
