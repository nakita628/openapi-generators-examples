import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'payment_request.payment_status_updated'",
      object_type: "'payment_request'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_request: PaymentRequestObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
