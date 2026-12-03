import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentObjectSchema } from '../components'

export const postPaymentRequiresAction = os
  .route({
    method: 'POST',
    path: '/payment_requires_action',
    summary: 'An action is required to process a payment',
    description: 'An action is required to process a payment',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment.requires_action'),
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
