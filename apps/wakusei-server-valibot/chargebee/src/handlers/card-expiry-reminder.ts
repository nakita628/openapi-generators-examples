import { os } from '@orpc/server'
import { CardExpiryReminderEventSchema } from '../components'

export const postCardExpiryReminder = os
  .route({
    method: 'POST',
    path: '/card_expiry_reminder',
    summary:
      "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.",
    description:
      "Triggered when the customer's credit card is expiring soon. Triggered 30 days before the expiry date.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(CardExpiryReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
