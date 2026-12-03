import { os } from '@orpc/server'
import { CustomerBusinessEntityChangedEventSchema } from '../components'

export const postCustomerBusinessEntityChanged = os
  .route({
    method: 'POST',
    path: '/customer_business_entity_changed',
    summary: "Triggered when a customer's business entity is changed",
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerBusinessEntityChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
