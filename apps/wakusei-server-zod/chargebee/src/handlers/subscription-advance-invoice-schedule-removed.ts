import { os } from '@orpc/server'
import { SubscriptionAdvanceInvoiceScheduleRemovedEventSchema } from '../components'

export const postSubscriptionAdvanceInvoiceScheduleRemoved = os
  .route({
    method: 'POST',
    path: '/subscription_advance_invoice_schedule_removed',
    summary: 'Triggered when scheduled advance invoice is removed for a subscription.',
    description: 'Triggered when scheduled advance invoice is removed for a subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionAdvanceInvoiceScheduleRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
