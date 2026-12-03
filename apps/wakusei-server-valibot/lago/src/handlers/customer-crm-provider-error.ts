import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('customer.crm_provider_error'),
      object_type: v.literal('crm_provider_customer_error'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
