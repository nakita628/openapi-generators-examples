import { os } from '@orpc/server'
import { SubscriptionChangesScheduledEventSchema } from '../components'

export const postSubscriptionChangesScheduled = os
  .route({
    method: 'POST',
    path: '/subscription_changes_scheduled',
    summary:
      'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.',
    description:
      'Triggered when subscription changes are scheduled for later. Changes will be applied at the end of current term.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionChangesScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
