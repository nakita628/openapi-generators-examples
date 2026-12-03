import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      event: EventSchema,
      notifiedSubscribers: z
        .array(z.string())
        .meta({ description: 'The IDs of subscriptions that have already received this event' })
        .exactOptional(),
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
    z.object({
      subscriptionId: z.string(),
      topics: z.array(z.string()).meta({ description: 'The topics to subscribe to' }),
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
  .input(z.object({ subscriptionId: z.string() }))
  .output(z.object({ events: z.array(EventSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
