import { os } from '@orpc/server'
import { AttemptedDeliveryResolvedSchema } from '../components'

export const putAttemptedDeliveryQueryResolved = os
  .route({
    method: 'PUT',
    path: '/attempted-delivery-query-resolved',
    tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
    summary: 'Attempted delivery query resolved',
    description:
      'This webhook will be invoked whenever an attempted delivery query has been resolved.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(AttemptedDeliveryResolvedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
