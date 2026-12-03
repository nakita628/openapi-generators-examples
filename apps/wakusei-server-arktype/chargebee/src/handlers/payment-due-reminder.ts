import { os } from '@orpc/server'
import { PaymentDueReminderEventSchema } from '../components'

export const postPaymentDueReminder = os
  .route({
    method: 'POST',
    path: '/payment_due_reminder',
    summary:
      'Triggered when an invoice in payment_due or not_paid [status](https://apidocs.chargebee.com/docs/api/invoices/invoice-object#status) remains unpaid for a configured number of days after its due date.',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentDueReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
