import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateAnEventSubscriptionParametersSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
} from '../components'

export const getEventSubscriptions = os
  .route({
    method: 'GET',
    path: '/event_subscriptions',
    summary: 'List Event Subscriptions',
    successDescription: 'Event Subscription List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
    }),
  )
  .output(EventSubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventSubscriptions = os
  .route({
    method: 'POST',
    path: '/event_subscriptions',
    summary: 'Create an Event Subscription',
    successDescription: 'Event Subscription',
  })
  .input(CreateAnEventSubscriptionParametersSchema)
  .output(EventSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventSubscriptionsEventSubscriptionId = os
  .route({
    method: 'GET',
    path: '/event_subscriptions/{event_subscription_id}',
    summary: 'Retrieve an Event Subscription',
    successDescription: 'Event Subscription',
  })
  .input(
    z.object({
      event_subscription_id: z
        .string()
        .meta({ description: 'The identifier of the Event Subscription.' }),
    }),
  )
  .output(EventSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventSubscriptionsEventSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/event_subscriptions/{event_subscription_id}',
    summary: 'Update an Event Subscription',
    successDescription: 'Event Subscription',
  })
  .input(
    z.object({
      event_subscription_id: z
        .string()
        .meta({ description: 'The identifier of the Event Subscription.' }),
      status: z
        .enum(['active', 'disabled', 'deleted'])
        .meta({ description: 'The status to update the Event Subscription with.' })
        .exactOptional(),
    }),
  )
  .output(EventSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
