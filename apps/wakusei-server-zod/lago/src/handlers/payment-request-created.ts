import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentRequestObjectSchema } from '../components'

export const postPaymentRequestCreated = os
  .route({
    method: 'POST',
    path: '/payment_request_created',
    summary: 'A new payment request has been created',
    description: 'A new payment request has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment_request.created'),
      object_type: z.literal('payment_request'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_request: PaymentRequestObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
