import { os } from '@orpc/server'
import { InvoiceGeneratedEventSchema } from '../components'

export const postInvoiceGenerated = os
  .route({
    method: 'POST',
    path: '/invoice_generated',
    summary:
      'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.',
    description:
      'Event triggered when a new invoice is created except when created with status as pending. For pending invoices, this event is triggered when the invoice is closed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(InvoiceGeneratedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
