import { os } from '@orpc/server'
import { OrderDeletedEventSchema } from '../components'

export const postOrderDeleted = os
  .route({
    method: 'POST',
    path: '/order_deleted',
    summary: 'Triggered when an order is deleted.',
    description: 'Triggered when an order is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OrderDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
