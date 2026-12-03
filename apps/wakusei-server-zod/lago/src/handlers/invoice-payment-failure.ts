import { os } from '@orpc/server'
import * as z from 'zod'
import { InvoicePaymentFailureObjectSchema } from '../components'

export const postInvoicePaymentFailure = os
  .route({
    method: 'POST',
    path: '/invoice_payment_failure',
    summary: 'A payment attempt for an invoice has failed on a payment provider',
    description: 'A payment attempt for an invoice has failed on a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('invoice.payment_failure'),
      object_type: z.literal('payment_provider_invoice_payment_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_provider_invoice_payment_error: InvoicePaymentFailureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
