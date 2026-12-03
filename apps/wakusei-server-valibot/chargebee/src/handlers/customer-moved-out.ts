import { os } from '@orpc/server'
import { CustomerMovedOutEventSchema } from '../components'

export const postCustomerMovedOut = os
  .route({
    method: 'POST',
    path: '/customer_moved_out',
    summary: 'Triggered when a customer is copied to another site.',
    description: 'Triggered when a customer is copied to another site.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerMovedOutEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
