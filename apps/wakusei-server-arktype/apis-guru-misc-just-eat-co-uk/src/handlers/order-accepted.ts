import { os } from '@orpc/server'
import { OrderAcceptedSchema } from '../components'

export const postOrderAccepted = os
  .route({
    method: 'POST',
    path: '/order-accepted',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
    summary: 'Order accepted',
    description: 'This webhook will be invoked whenever the order was accepted.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(OrderAcceptedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
