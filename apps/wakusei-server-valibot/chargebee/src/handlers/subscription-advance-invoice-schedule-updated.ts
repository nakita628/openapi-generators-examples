import { os } from '@orpc/server'
import { SubscriptionAdvanceInvoiceScheduleUpdatedEventSchema } from '../components'

export const postSubscriptionAdvanceInvoiceScheduleUpdated = os
  .route({
    method: 'POST',
    path: '/subscription_advance_invoice_schedule_updated',
    summary: 'Triggered when scheduled advance invoice is updated for a subscription.',
    description: 'Triggered when scheduled advance invoice is updated for a subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionAdvanceInvoiceScheduleUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
