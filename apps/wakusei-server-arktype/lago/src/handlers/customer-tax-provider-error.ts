import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerTaxProviderErrorObjectSchema } from '../components'

export const postCustomerTaxProviderError = os
  .route({
    method: 'POST',
    path: '/customer_tax_provider_error',
    summary: 'An error was encountered while fetching taxes for a customer on a tax provider',
    description: 'An error was encountered while fetching taxes for a customer on a tax provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.tax_provider_error'",
      object_type: "'tax_provider_customer_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      tax_provider_customer_error: CustomerTaxProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
