import { os } from '@orpc/server'
import { SubscriptionScheduledPauseRemovedEventSchema } from '../components'

export const postSubscriptionScheduledPauseRemoved = os
  .route({
    method: 'POST',
    path: '/subscription_scheduled_pause_removed',
    summary: 'Triggered when scheduled pause is removed for the subscription.',
    description: 'Triggered when scheduled pause is removed for the subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionScheduledPauseRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
