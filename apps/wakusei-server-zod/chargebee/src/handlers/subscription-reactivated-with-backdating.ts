import { os } from '@orpc/server'
import { SubscriptionReactivatedWithBackdatingEventSchema } from '../components'

export const postSubscriptionReactivatedWithBackdating = os
  .route({
    method: 'POST',
    path: '/subscription_reactivated_with_backdating',
    summary:
      'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.',
    description:
      'Triggered when the subscription is moved from `cancelled` `status` to `active` or `in_trial`, while `reactivate_from` is set to a value in the past.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionReactivatedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
