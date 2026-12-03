import { os } from '@orpc/server'
import { CustomerMovedInEventSchema } from '../components'

export const postCustomerMovedIn = os
  .route({
    method: 'POST',
    path: '/customer_moved_in',
    summary: 'Triggered when a customer is copied from another site.',
    description: 'Triggered when a customer is copied from another site.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerMovedInEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
