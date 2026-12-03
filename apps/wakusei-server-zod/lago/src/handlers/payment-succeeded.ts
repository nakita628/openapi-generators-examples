import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentObjectSchema } from '../components'

export const postPaymentSucceeded = os
  .route({
    method: 'POST',
    path: '/payment_succeeded',
    summary: 'A payment has been successfully processed',
    description: 'A payment has been successfully processed by the payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment.succeeded'),
      object_type: z.literal('payment'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment: PaymentObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
