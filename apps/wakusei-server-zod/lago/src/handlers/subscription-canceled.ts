import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionCanceled = os
  .route({
    method: 'POST',
    path: '/subscription_canceled',
    summary: 'A subscription has been canceled',
    description:
      'A subscription has been canceled before its activation. For payment-gated subscriptions this happens when the gating payment fails or the activation rule expires, in which case the `cancellation_reason` field is set.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('subscription.canceled'),
      object_type: z.literal('subscription'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
