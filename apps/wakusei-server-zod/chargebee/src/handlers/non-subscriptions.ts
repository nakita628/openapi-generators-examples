import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'non-subscription-app-id': z.string().meta({ examples: [null] }) }))
  .output(
    z
      .object({
        non_subscription: NonSubscriptionSchema.meta({
          description: 'Resource object representing non_subscription\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
