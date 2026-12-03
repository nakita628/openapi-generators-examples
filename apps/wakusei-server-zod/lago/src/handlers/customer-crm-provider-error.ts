import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerIntegrationErrorObjectSchema } from '../components'

export const postCustomerCrmProviderError = os
  .route({
    method: 'POST',
    path: '/customer_crm_provider_error',
    summary: 'An error was encountered while syncing a customer to a CRM provider',
    description: 'An error was encountered while syncing a customer to a CRM provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('customer.crm_provider_error'),
      object_type: z.literal('crm_provider_customer_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
