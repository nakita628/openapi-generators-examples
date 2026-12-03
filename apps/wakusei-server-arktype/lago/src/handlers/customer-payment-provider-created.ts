import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerObjectSchema } from '../components'

export const postCustomerPaymentProviderCreated = os
  .route({
    method: 'POST',
    path: '/customer_payment_provider_created',
    summary: 'A customer has been created on a payment provider',
    description: 'A customer has been created on a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.payment_provider_created'",
      object_type: "'customer'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      customer: CustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
