import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerObjectSchema } from '../components'

export const postCustomerUpdated = os
  .route({
    method: 'POST',
    path: '/customer_updated',
    summary: 'A customer has been updated',
    description: 'A customer has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.updated'",
      object_type: "'customer'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      customer: CustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
