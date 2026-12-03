import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerObjectSchema } from '../components'

export const postCustomerCreated = os
  .route({
    method: 'POST',
    path: '/customer_created',
    summary: 'A new customer has been created',
    description: 'A new customer has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'customer.created'",
      object_type: "'customer'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      customer: CustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
