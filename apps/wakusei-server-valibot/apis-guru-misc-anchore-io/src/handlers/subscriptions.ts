import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubscriptionListSchema, SubscriptionRequestSchema } from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: 'List all subscriptions',
    successDescription: 'Subscription listing',
  })
  .input(
    v.object({
      subscription_key: v.optional(v.string()),
      subscription_type: v.optional(v.string()),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Add a subscription of a specific type',
    description: 'Create a new subscription to watch a tag and get notifications of changes',
    successDescription: 'Subscription add success',
  })
  .input(SubscriptionRequestSchema)
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Get a specific subscription set',
    successDescription: 'Filtered subscription list by type',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSubscriptionId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Update an existing and specific subscription',
    successDescription: 'Subscription add success',
  })
  .input(
    v.object({
      subscriptionId: v.string(),
      active: v.optional(
        v.pipe(v.boolean(), v.description('Toggle the subscription processing on or off')),
      ),
      subscription_value: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The new subscription value, e.g. the new tag to be subscribed to'),
        ),
      ),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Delete subscriptions of a specific type',
    successDescription: 'Delete success',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
