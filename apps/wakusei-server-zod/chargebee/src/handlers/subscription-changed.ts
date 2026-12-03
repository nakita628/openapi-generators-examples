import { os } from '@orpc/server'
import { SubscriptionChangedEventSchema } from '../components'

export const postSubscriptionChanged = os
  .route({
    method: 'POST',
    path: '/subscription_changed',
    summary: "Triggered when the subscription's recurring items are changed.",
    description: "Triggered when the subscription's recurring items are changed.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
