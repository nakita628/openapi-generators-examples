import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceDeleted = os
  .route({
    method: 'POST',
    path: '/invoice_deleted',
    summary: 'A draft invoice has been deleted',
    description: 'A draft invoice has been deleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'invoice.deleted'",
      object_type: "'invoice'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
