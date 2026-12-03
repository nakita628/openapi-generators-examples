import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerCheckoutUrlSchema } from '../components'

export const postCustomerCheckoutUrlGenerated = os
  .route({
    method: 'POST',
    path: '/customer_checkout_url_generated',
    summary: 'A checkout URL was generated for a customer',
    description: 'A checkout URL was generated for a customer',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.checkout_url_generated'",
      object_type: "'payment_provider_customer_checkout_url'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_provider_customer_checkout_url: CustomerCheckoutUrlSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
