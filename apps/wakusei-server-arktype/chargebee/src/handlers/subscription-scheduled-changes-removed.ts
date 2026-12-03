import { os } from '@orpc/server'
import { SubscriptionScheduledChangesRemovedEventSchema } from '../components'

export const postSubscriptionScheduledChangesRemoved = os
  .route({
    method: 'POST',
    path: '/subscription_scheduled_changes_removed',
    summary: 'Triggered when scheduled change for the subscription is removed.',
    description: 'Triggered when scheduled change for the subscription is removed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionScheduledChangesRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
