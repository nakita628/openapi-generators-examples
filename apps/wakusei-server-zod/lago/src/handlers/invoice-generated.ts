import { os } from '@orpc/server'
import * as z from 'zod'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceGenerated = os
  .route({
    method: 'POST',
    path: '/invoice_generated',
    summary: 'A new invoice PDF has been generated',
    description: 'A new invoice PDF has been generated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('invoice.generated'),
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
