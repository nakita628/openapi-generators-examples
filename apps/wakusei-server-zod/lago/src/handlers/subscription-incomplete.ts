import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionIncomplete = os
  .route({
    method: 'POST',
    path: '/subscription_incomplete',
    summary: 'A subscription is incomplete and waiting for payment',
    description:
      'A payment-gated subscription has been created in the `incomplete` state and is waiting for the gating payment to succeed before it is activated.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('subscription.incomplete'),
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
