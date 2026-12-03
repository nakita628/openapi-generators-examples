import { os } from '@orpc/server'
import { SubscriptionResumedEventSchema } from '../components'

export const postSubscriptionResumed = os
  .route({
    method: 'POST',
    path: '/subscription_resumed',
    summary: 'Triggered when the subscription is resumed.',
    description: 'Triggered when the subscription is resumed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionResumedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
