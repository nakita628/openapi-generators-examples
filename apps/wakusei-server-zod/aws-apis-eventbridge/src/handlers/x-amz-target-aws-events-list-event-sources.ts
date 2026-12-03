import { os } from '@orpc/server'
import { ListEventSourcesRequestSchema, ListEventSourcesResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListEventSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListEventSources',
    description:
      'You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_CreateEventBus.html">CreateEventBus</a>.',
    successDescription: 'Success',
  })
  .input(ListEventSourcesRequestSchema)
  .output(ListEventSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
