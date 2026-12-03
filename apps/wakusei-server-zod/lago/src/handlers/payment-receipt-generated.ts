import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentReceiptObjectSchema } from '../components'

export const postPaymentReceiptGenerated = os
  .route({
    method: 'POST',
    path: '/payment_receipt_generated',
    summary: 'The PDF of a payment receipt has been generated',
    description: 'The PDF of a payment receipt has been generated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment_receipt.generated'),
      object_type: z.literal('payment_receipt'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_receipt: PaymentReceiptObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
