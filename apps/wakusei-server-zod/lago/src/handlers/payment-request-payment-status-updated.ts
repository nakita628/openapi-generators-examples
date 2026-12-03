import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentRequestObjectSchema } from '../components'

export const postPaymentRequestPaymentStatusUpdated = os
  .route({
    method: 'POST',
    path: '/payment_request_payment_status_updated',
    summary: 'The payment status of a payment request has been updated',
    description: 'The payment status of a payment request has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('payment_request.payment_status_updated'),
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
