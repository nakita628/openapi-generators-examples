import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      subscription_key: z.string().exactOptional(),
      subscription_type: z.string().exactOptional(),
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
  .input(z.object({ subscriptionId: z.string() }))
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
    z.object({
      subscriptionId: z.string(),
      active: z
        .boolean()
        .meta({ description: 'Toggle the subscription processing on or off' })
        .exactOptional(),
      subscription_value: z
        .string()
        .nullable()
        .meta({ description: 'The new subscription value, e.g. the new tag to be subscribed to' })
        .exactOptional(),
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
  .input(z.object({ subscriptionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
