import { os } from '@orpc/server'
import { OrderCancelled2Schema } from '../components'

export const postOrderCancelled = os
  .route({
    method: 'POST',
    path: '/order-cancelled',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
    summary: 'Order cancelled',
    description: 'This webhook will be invoked whenever the order was cancelled.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(OrderCancelled2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
