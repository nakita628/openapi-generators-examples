import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('customer.payment_provider_error'),
      object_type: z.literal('payment_provider_customer_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      payment_provider_customer_error: CustomerPaymentProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
