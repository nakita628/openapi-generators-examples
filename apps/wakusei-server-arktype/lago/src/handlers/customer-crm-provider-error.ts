import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'customer.crm_provider_error'",
      object_type: "'crm_provider_customer_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
