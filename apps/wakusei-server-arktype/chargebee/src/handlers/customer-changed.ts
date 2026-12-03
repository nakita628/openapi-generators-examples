import { os } from '@orpc/server'
import { CustomerChangedEventSchema } from '../components'

export const postCustomerChanged = os
  .route({
    method: 'POST',
    path: '/customer_changed',
    summary: 'Triggered when a customer is changed.',
    description:
      'Triggered when customer details are changed, and the payment method role of a customer is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
