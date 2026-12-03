import { os } from '@orpc/server'
import { OrderCancelledEventSchema } from '../components'

export const postOrderCancelled = os
  .route({
    method: 'POST',
    path: '/order_cancelled',
    summary: 'Triggered when an order is cancelled.',
    description: 'Triggered when an order is cancelled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
