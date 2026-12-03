import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentProviderErrorObjectSchema } from '../components'

export const postPaymentProviderError = os
  .route({
    method: 'POST',
    path: '/payment_provider_error',
    summary: 'An error was raised by a payment provider',
    description: 'An error was raised by a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'payment_provider.error'",
      object_type: "'payment_provider_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_provider_error: PaymentProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
