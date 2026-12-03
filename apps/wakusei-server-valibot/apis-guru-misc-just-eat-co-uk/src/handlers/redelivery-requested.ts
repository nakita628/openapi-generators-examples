import { os } from '@orpc/server'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

export const putRedeliveryRequested = os
  .route({
    method: 'PUT',
    path: '/redelivery-requested',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
    summary: 'Customer Requested Redelivery',
    description:
      'This webhook will be invoked whenever the customer responds to the attempted delivery notification.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(AttemptedDeliveryResponseReceivedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
