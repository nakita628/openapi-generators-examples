import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('customer.vies_check'),
      object_type: v.literal('customer'),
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
      customer: CustomerViesCheckObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
