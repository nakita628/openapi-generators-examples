import { os } from '@orpc/server'
import { PendingInvoiceUpdatedEventSchema } from '../components'

export const postPendingInvoiceUpdated = os
  .route({
    method: 'POST',
    path: '/pending_invoice_updated',
    summary:
      "Triggered when you make the following changes to the invoice - void, delete, invoice address update, status change, payment changes - apply payment / remove payment, credit apply/remove, credit note creation, and so on. 'Invoice_updated' is triggered for all changes made to the invoice except for the changes which trigger 'pending_invoice_updated'.",
    description:
      'Triggered when you make the following changes to a pending invoice: add a charge, add a non-recurring addon, or delete a line item.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PendingInvoiceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
