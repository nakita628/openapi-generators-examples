import { os } from '@orpc/server'
import { OrderTimeUpdatedSchema } from '../components'

export const postOrderTimeUpdated = os
  .route({
    method: 'POST',
    path: '/order-time-updated',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
    summary: 'Order time updated',
    description:
      'Callback to notify recipients that there has been a change to the restaurant order times for a given day and service type',
  })
  .input(OrderTimeUpdatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
