import { os } from '@orpc/server'
import * as z from 'zod'
import { InvoicePaymentDisputeLostObjectSchema } from '../components'

export const postInvoicePaymentDisputeLost = os
  .route({
    method: 'POST',
    path: '/invoice_payment_dispute_lost',
    summary: 'A payment dispute has been lost for an invoice payment',
    description: 'A payment dispute has been lost for an invoice payment',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('invoice.payment_dispute_lost'),
      object_type: z.literal('payment_dispute_lost'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
