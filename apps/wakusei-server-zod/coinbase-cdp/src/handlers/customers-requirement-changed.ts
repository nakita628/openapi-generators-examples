import { os } from '@orpc/server'
import { CustomersRequirementChangedEventSchema } from '../components'

export const postCustomersRequirementChanged = os
  .route({
    method: 'POST',
    path: '/customersRequirementChanged',
    tags: ['Customers'],
    summary: 'Customers requirement changed',
    description:
      'Triggered when the `customers.requirement.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(CustomersRequirementChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
