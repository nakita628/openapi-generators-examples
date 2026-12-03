import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionResponseSchema } from '../components'

export const getSubscription = os
  .route({
    method: 'GET',
    path: '/subscription',
    tags: ['subscription'],
    description:
      'This method retrieves a list of subscriptions associated with the seller account.',
    successDescription: 'Success',
  })
  .input(type({ 'limit?': type('string'), 'continuation_token?': type('string') }))
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
