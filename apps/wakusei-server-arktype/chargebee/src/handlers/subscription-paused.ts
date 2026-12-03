import { os } from '@orpc/server'
import { SubscriptionPausedEventSchema } from '../components'

export const postSubscriptionPaused = os
  .route({
    method: 'POST',
    path: '/subscription_paused',
    summary: 'Triggered when the subscription is paused.',
    description: 'Triggered when the subscription is paused.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionPausedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
