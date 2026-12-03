import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('invoice.resynced'),
      object_type: z.literal('invoice'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
