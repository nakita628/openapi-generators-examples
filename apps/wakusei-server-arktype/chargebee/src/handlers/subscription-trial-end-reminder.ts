import { os } from '@orpc/server'
import { SubscriptionTrialEndReminderEventSchema } from '../components'

export const postSubscriptionTrialEndReminder = os
  .route({
    method: 'POST',
    path: '/subscription_trial_end_reminder',
    summary: "Triggered 6 days prior to the trial period's end date.",
    description: "Triggered 6 days prior to the trial period's end date.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionTrialEndReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
