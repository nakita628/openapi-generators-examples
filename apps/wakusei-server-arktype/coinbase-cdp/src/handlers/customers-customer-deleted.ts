import { os } from '@orpc/server'
import { CustomersCustomerDeletedEventSchema } from '../components'

export const postCustomersCustomerDeleted = os
  .route({
    method: 'POST',
    path: '/customersCustomerDeleted',
    tags: ['Customers'],
    summary: 'Customer deleted',
    description:
      'Triggered when the `customers.customer.deleted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(CustomersCustomerDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
