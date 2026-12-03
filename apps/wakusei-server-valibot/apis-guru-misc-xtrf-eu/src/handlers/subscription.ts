import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSubscription = os
  .route({
    method: 'GET',
    path: '/subscription',
    tags: ['Subscription'],
    summary: 'Returns all subscriptions',
    description:
      'Returns all subscriptions. Subscriptions are automatically removed if they do not work (ie. if 404 status is returned). To improve notification reliability one can use this method to check if subscription is still active and re-subscribe if necessary.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscription = os
  .route({
    method: 'POST',
    path: '/subscription',
    tags: ['Subscription'],
    summary: 'Subscribe to event',
    description: 'Subscribe to event. Returns subscription Id.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionSupports = os
  .route({
    method: 'GET',
    path: '/subscription/supports',
    tags: ['Subscription'],
    summary: 'This method can be used to determine if hooks are supported.',
    description: 'This method can be used to determine if hooks are supported.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/subscription/{subscriptionId}',
    tags: ['Subscription'],
    summary: 'Unsubscribe from event',
    description: 'Unsubscribe from job status changed event',
    successDescription: 'Success',
  })
  .input(v.object({ subscriptionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
