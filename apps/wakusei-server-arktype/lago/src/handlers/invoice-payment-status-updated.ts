import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoicePaymentStatusUpdated = os
  .route({
    method: 'POST',
    path: '/invoice_payment_status_updated',
    summary: 'The payment status of an invoice has been updated',
    description: 'The payment status of an invoice has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'invoice.payment_status_updated'",
      object_type: "'invoice'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
