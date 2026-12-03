import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'customer.vies_check'",
      object_type: "'customer'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      customer: CustomerViesCheckObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
