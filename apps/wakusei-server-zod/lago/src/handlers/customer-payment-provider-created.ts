import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('customer.payment_provider_created'),
      object_type: z.literal('customer'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      customer: CustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
