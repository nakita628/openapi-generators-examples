import { os } from '@orpc/server'
import { OrderUpdatedEventSchema } from '../components'

export const postOrderUpdated = os
  .route({
    method: 'POST',
    path: '/order_updated',
    summary: 'Triggered when an order is updated.',
    description: 'Triggered when an order is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
