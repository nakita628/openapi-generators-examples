import { os } from '@orpc/server'
import * as z from 'zod'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceReadyToFinalize = os
  .route({
    method: 'POST',
    path: '/invoice_ready_to_finalize',
    summary: 'A draft invoice is ready to be finalized',
    description:
      'A draft invoice is ready to be finalized (taxes are resolved). Sent when the draft invoice is created if no tax provider call is pending, or once the tax provider has returned taxes for the draft invoice.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('invoice.ready_to_finalize'),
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
