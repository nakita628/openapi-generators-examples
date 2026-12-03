import { os } from '@orpc/server'
import { SubscriptionAdvanceInvoiceScheduleAddedEventSchema } from '../components'

export const postSubscriptionAdvanceInvoiceScheduleAdded = os
  .route({
    method: 'POST',
    path: '/subscription_advance_invoice_schedule_added',
    summary: 'Triggered when advance invoice is scheduled for a subscription.',
    description: 'Triggered when advance invoice is scheduled for a subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionAdvanceInvoiceScheduleAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
