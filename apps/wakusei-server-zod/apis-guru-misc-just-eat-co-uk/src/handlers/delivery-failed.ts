import { os } from '@orpc/server'
import { AttemptedDeliveryCreatedSchema } from '../components'

export const putDeliveryFailed = os
  .route({
    method: 'PUT',
    path: '/delivery-failed',
    tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
    summary: 'Delivery Attempt Failed',
    description:
      'This webhook will be invoked whenever an attempted delivery event is created from the device.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(AttemptedDeliveryCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
