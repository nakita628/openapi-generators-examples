import { os } from '@orpc/server'
import { SubscriptionRenewalReminderEventSchema } from '../components'

export const postSubscriptionRenewalReminder = os
  .route({
    method: 'POST',
    path: '/subscription_renewal_reminder',
    summary: "Triggered 3 days before each subscription's renewal.",
    description: "Triggered 3 days before each subscription's renewal.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRenewalReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
