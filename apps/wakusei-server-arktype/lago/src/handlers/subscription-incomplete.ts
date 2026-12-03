import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'subscription.incomplete'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
