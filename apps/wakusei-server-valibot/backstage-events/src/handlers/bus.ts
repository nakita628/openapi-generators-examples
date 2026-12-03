import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      event: EventSchema,
      notifiedSubscribers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The IDs of subscriptions that have already received this event'),
        ),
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
    v.object({
      subscriptionId: v.string(),
      topics: v.pipe(v.array(v.string()), v.description('The topics to subscribe to')),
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
  .input(v.object({ subscriptionId: v.string() }))
  .output(v.object({ events: v.array(EventSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
