import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('customer.checkout_url_generated'),
      object_type: z.literal('payment_provider_customer_checkout_url'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_provider_customer_checkout_url: CustomerCheckoutUrlSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
