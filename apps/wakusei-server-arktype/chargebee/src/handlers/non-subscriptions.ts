import { os } from '@orpc/server'
import { type } from 'arktype'
import { NonSubscriptionSchema } from '../components'

export const postNonSubscriptionsNonSubscriptionAppIdOneTimePurchase = os
  .route({
    method: 'POST',
    path: '/non_subscriptions/{non-subscription-app-id}/one_time_purchase',
    tags: ['non_subscriptions'],
    summary: 'One time purchase',
    description:
      'This API is used to sync consumable, non-consumable, and non-renewing product payments in Chargebee.\n',
  })
  .input(type({ 'non-subscription-app-id': type('string') }))
  .output(
    type({
      non_subscription: NonSubscriptionSchema.describe(
        'Resource object representing non_subscription\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
