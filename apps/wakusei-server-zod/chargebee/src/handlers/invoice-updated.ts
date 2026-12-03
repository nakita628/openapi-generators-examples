import { os } from '@orpc/server'
import { InvoiceUpdatedEventSchema } from '../components'

export const postInvoiceUpdated = os
  .route({
    method: 'POST',
    path: '/invoice_updated',
    summary:
      'Triggered when you make the following changes to a pending invoice - add a charge, add a non-recurring addon, or delete a line item.',
    description:
      'Triggered when changes are made to a finalized invoice, including voiding, deletion, invoice address updates, status changes, and payment changes such as applying or removing a payment, applying or removing a credit, and credit note creation. `pending_invoice_updated` is triggered for changes specific to pending invoices; invoice_updated covers all other invoice changes.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(InvoiceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
