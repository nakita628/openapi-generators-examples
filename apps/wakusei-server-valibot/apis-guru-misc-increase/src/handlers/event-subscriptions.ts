import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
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
    v.object({
      event_subscription_id: v.pipe(
        v.string(),
        v.description('The identifier of the Event Subscription.'),
      ),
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
    v.object({
      event_subscription_id: v.pipe(
        v.string(),
        v.description('The identifier of the Event Subscription.'),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'disabled', 'deleted']),
          v.description('The status to update the Event Subscription with.'),
        ),
      ),
    }),
  )
  .output(EventSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
