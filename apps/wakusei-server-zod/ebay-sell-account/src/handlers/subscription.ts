import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(
    z.object({ limit: z.string().exactOptional(), continuation_token: z.string().exactOptional() }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
