import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('subscription.incomplete'),
      object_type: v.literal('subscription'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
