import { os } from '@orpc/server'
import { NetdPaymentDueReminderEventSchema } from '../components'

export const postNetdPaymentDueReminder = os
  .route({
    method: 'POST',
    path: '/netd_payment_due_reminder',
    summary: "Sent when a invoice's due period is about to end",
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(NetdPaymentDueReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
