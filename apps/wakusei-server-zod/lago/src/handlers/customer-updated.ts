import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('customer.updated'),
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
