import { os } from '@orpc/server'
import { SubscriptionReactivatedEventSchema } from '../components'

export const postSubscriptionReactivated = os
  .route({
    method: 'POST',
    path: '/subscription_reactivated',
    summary:
      'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.',
    description:
      'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionReactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
