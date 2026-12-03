import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'payment.succeeded'",
      object_type: "'payment'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment: PaymentObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
