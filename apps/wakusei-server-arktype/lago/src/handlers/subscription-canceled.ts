import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'subscription.canceled'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
