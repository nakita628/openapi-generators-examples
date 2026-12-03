import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ limit: v.optional(v.string()), continuation_token: v.optional(v.string()) }))
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
