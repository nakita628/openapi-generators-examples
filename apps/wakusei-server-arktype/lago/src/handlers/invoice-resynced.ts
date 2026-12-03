import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceResynced = os
  .route({
    method: 'POST',
    path: '/invoice_resynced',
    summary: 'An invoice has been resynced with Salesforce',
    description: 'An invoice has been resynced with Salesforce',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'invoice.resynced'",
      object_type: "'invoice'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
