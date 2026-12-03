import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('invoice.payment_status_updated'),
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
