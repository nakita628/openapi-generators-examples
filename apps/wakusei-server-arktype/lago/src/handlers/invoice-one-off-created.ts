import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceOneOffCreated = os
  .route({
    method: 'POST',
    path: '/invoice_one_off_created',
    summary: 'A new one off invoice has been emitted',
    description: 'A new one off invoice has been emitted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'invoice.one_off_created'",
      object_type: "'invoice'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
