import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const postBusV1Events = os
  .route({
    method: 'POST',
    path: '/bus/v1/events',
    description: 'Publish a new event',
    successStatus: 201,
    successDescription: 'The event was published successfully',
  })
  .input(
    type({
      event: EventSchema,
      'notifiedSubscribers?': type('string[]').describe(
        'The IDs of subscriptions that have already received this event',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBusV1SubscriptionsSubscriptionId = os
  .route({
    method: 'PUT',
    path: '/bus/v1/subscriptions/{subscriptionId}',
    description: 'Ensures that the subscription exists with the provided configuration',
    successStatus: 201,
    successDescription: 'The subscription exists or was created successfully',
  })
  .input(
    type({
      subscriptionId: type('string'),
      topics: type('string[]').describe('The topics to subscribe to'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusV1SubscriptionsSubscriptionIdEvents = os
  .route({
    method: 'GET',
    path: '/bus/v1/subscriptions/{subscriptionId}/events',
    description: 'Get new events for the provided subscription',
    successDescription: 'New events',
  })
  .input(type({ subscriptionId: type('string') }))
  .output(type({ events: type(EventSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
