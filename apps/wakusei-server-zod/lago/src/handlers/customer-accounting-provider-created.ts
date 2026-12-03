import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('customer.accounting_provider_created'),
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
