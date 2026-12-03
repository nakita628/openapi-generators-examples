import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'payment.requires_action'",
      object_type: "'payment'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment: PaymentObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
