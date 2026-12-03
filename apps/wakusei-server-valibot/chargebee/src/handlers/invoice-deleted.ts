import { os } from '@orpc/server'
import { InvoiceDeletedEventSchema } from '../components'

export const postInvoiceDeleted = os
  .route({
    method: 'POST',
    path: '/invoice_deleted',
    summary: 'Event triggered when an invoice is deleted.',
    description: 'Event triggered when an invoice is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(InvoiceDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
