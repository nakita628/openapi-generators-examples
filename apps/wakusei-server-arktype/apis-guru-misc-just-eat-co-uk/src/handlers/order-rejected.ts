import { os } from '@orpc/server'
import { OrderRejectedSchema } from '../components'

export const postOrderRejected = os
  .route({
    method: 'POST',
    path: '/order-rejected',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
    summary: 'Order rejected',
    description: 'This webhook will be invoked whenever the order was rejected.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(OrderRejectedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
