import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({ 'non-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  )
  .output(
    v.pipe(
      v.object({
        non_subscription: v.pipe(
          NonSubscriptionSchema,
          v.description('Resource object representing non_subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
