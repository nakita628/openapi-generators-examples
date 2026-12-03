import { os } from '@orpc/server'
import { PendingInvoiceCreatedEventSchema } from '../components'

export const postPendingInvoiceCreated = os
  .route({
    method: 'POST',
    path: '/pending_invoice_created',
    summary:
      'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the “Notify for Pending Invoices” option is enabled.',
    description:
      'Event triggered (in the case of metered billing) when a "Pending" invoice is created that has usage related charges or line items to be added, before being closed. This is triggered only when the "Notify for Pending Invoices" option is enabled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PendingInvoiceCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
