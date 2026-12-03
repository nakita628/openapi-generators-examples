import { os } from '@orpc/server'
import { OrderReadyForPreparationSchema } from '../components'

export const postOrderReadyForPreparationSync = os
  .route({
    method: 'POST',
    path: '/order-ready-for-preparation-sync',
    tags: ['Order Webhooks', 'publicly-accessible'],
    summary: 'Order ready for preparation (sync)',
    description:
      'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(OrderReadyForPreparationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
