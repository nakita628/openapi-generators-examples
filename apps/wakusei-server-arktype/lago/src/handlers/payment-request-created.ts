import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'payment_request.created'",
      object_type: "'payment_request'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_request: PaymentRequestObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
