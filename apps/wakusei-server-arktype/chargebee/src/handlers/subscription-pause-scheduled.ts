import { os } from '@orpc/server'
import { SubscriptionPauseScheduledEventSchema } from '../components'

export const postSubscriptionPauseScheduled = os
  .route({
    method: 'POST',
    path: '/subscription_pause_scheduled',
    summary: 'Triggered when the subscription is scheduled to pause.',
    description: 'Triggered when the subscription is scheduled to pause.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionPauseScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
