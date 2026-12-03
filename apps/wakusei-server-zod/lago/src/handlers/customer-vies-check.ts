import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerViesCheckObjectSchema } from '../components'

export const postCustomerViesCheck = os
  .route({
    method: 'POST',
    path: '/customer_vies_check',
    summary: 'VIES VAT number has been checked for a customer',
    description: 'VIES VAT number has been checked for a customer',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('customer.vies_check'),
      object_type: z.literal('customer'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      customer: CustomerViesCheckObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
