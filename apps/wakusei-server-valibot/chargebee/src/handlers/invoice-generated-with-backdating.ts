import { os } from '@orpc/server'
import { InvoiceGeneratedWithBackdatingEventSchema } from '../components'

export const postInvoiceGeneratedWithBackdating = os
  .route({
    method: 'POST',
    path: '/invoice_generated_with_backdating',
    summary:
      'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.',
    description:
      'Triggered when an invoice has been created with date set to a value in the past. However, if the invoice is created with a pending status and the site setting is to set invoice.date to the date of closing the invoice, this event is never triggered.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(InvoiceGeneratedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
