import { os } from '@orpc/server'
import { OrderDeliveredEventSchema } from '../components'

export const postOrderDelivered = os
  .route({
    method: 'POST',
    path: '/order_delivered',
    summary: 'Triggered when an order is delivered.',
    description: 'Triggered when an order is delivered.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderDeliveredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
