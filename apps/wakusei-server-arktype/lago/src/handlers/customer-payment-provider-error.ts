import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerPaymentProviderErrorObjectSchema } from '../components'

export const postCustomerPaymentProviderError = os
  .route({
    method: 'POST',
    path: '/customer_payment_provider_error',
    summary: 'An error was encountered while syncing a customer to a payment provider',
    description: 'An error was encountered while syncing a customer to a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.payment_provider_error'",
      object_type: "'payment_provider_customer_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_provider_customer_error: CustomerPaymentProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
