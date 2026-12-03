import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoicePaidCreditAdded = os
  .route({
    method: 'POST',
    path: '/invoice_paid_credit_added',
    summary: 'A new prepaid credit invoice has been emitted',
    description: 'A new prepaid credit invoice has been emitted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'invoice.paid_credit_added'",
      object_type: "'invoice'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
