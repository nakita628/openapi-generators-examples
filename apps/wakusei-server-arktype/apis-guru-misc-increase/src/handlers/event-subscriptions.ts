import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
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
    type({
      event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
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
    type({
      event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      'status?': type("'active' | 'disabled' | 'deleted'").describe(
        'The status to update the Event Subscription with.',
      ),
    }),
  )
  .output(EventSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
