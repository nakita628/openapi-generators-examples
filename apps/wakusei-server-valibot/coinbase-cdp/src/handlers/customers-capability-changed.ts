import { os } from '@orpc/server'
import { CustomersCapabilityChangedEventSchema } from '../components'

export const postCustomersCapabilityChanged = os
  .route({
    method: 'POST',
    path: '/customersCapabilityChanged',
    tags: ['Customers'],
    summary: 'Customers capability changed',
    description:
      'Triggered when the `customers.capability.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(CustomersCapabilityChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
