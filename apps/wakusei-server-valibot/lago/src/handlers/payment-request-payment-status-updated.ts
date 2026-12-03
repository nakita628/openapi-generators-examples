import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('payment_request.payment_status_updated'),
      object_type: v.literal('payment_request'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      payment_request: PaymentRequestObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
