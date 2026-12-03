import { os } from '@orpc/server'
import { OrderCreatedEventSchema } from '../components'

export const postOrderCreated = os
  .route({
    method: 'POST',
    path: '/order_created',
    summary: 'Triggered when an order is generated.',
    description: 'Triggered when an order is generated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
