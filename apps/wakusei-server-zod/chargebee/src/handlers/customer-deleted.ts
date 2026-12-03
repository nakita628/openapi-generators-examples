import { os } from '@orpc/server'
import { CustomerDeletedEventSchema } from '../components'

export const postCustomerDeleted = os
  .route({
    method: 'POST',
    path: '/customer_deleted',
    summary: 'Triggered when a customer is deleted.',
    description: 'Triggered when a customer is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
