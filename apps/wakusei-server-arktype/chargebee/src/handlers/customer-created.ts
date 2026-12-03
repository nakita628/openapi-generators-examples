import { os } from '@orpc/server'
import { CustomerCreatedEventSchema } from '../components'

export const postCustomerCreated = os
  .route({
    method: 'POST',
    path: '/customer_created',
    summary: 'Triggered when a customer is created.',
    description: 'Triggered when a customer is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
