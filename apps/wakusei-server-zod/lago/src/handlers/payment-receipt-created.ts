import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentReceiptObjectSchema } from '../components'

export const postPaymentReceiptCreated = os
  .route({
    method: 'POST',
    path: '/payment_receipt_created',
    summary: 'A new payment receipt has been created',
    description: 'A new payment receipt has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment_receipt.created'),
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
