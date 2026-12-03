import { os } from '@orpc/server'
import { SubscriptionCancellationReminderEventSchema } from '../components'

export const postSubscriptionCancellationReminder = os
  .route({
    method: 'POST',
    path: '/subscription_cancellation_reminder',
    summary: 'Triggered 6 days prior to the scheduled cancellation date.',
    description: 'Triggered 6 days prior to the scheduled cancellation date.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCancellationReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
