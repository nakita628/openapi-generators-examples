import { os } from '@orpc/server'
import { OrderResentEventSchema } from '../components'

export const postOrderResent = os
  .route({
    method: 'POST',
    path: '/order_resent',
    summary: 'Triggered when an order is resent.',
    description: 'Triggered when an order is resent.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderResentEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
