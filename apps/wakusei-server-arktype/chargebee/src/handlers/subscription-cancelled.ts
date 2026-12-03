import { os } from '@orpc/server'
import { SubscriptionCancelledEventSchema } from '../components'

export const postSubscriptionCancelled = os
  .route({
    method: 'POST',
    path: '/subscription_cancelled',
    summary:
      "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.",
    description:
      "Triggered when the subscription is cancelled. If it is cancelled due to non payment or because the card details are not present, the subscription will have the possible reason as 'cancel_reason'.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
