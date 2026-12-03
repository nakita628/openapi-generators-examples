import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerIntegrationErrorObjectSchema } from '../components'

export const postCustomerAccountingProviderError = os
  .route({
    method: 'POST',
    path: '/customer_accounting_provider_error',
    summary: 'An error was encountered while syncing a customer to an accounting provider',
    description: 'An error was encountered while syncing a customer to an accounting provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('customer.accounting_provider_error'),
      object_type: z.literal('accounting_provider_customer_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      accounting_provider_customer_error: CustomerIntegrationErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
