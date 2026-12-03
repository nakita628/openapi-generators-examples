import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerObjectSchema } from '../components'

export const postCustomerAccountingProviderCreated = os
  .route({
    method: 'POST',
    path: '/customer_accounting_provider_created',
    summary: 'A customer was created on an accounting integration',
    description: 'A customer was created on an accounting integration',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.accounting_provider_created'",
      object_type: "'customer'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      customer: CustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
