import { os } from '@orpc/server'
import { OrderReturnedEventSchema } from '../components'

export const postOrderReturned = os
  .route({
    method: 'POST',
    path: '/order_returned',
    summary: 'Triggered when an order is returned.',
    description: 'Triggered when an order is returned.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderReturnedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
