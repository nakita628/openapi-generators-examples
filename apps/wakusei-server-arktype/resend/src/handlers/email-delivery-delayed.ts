import { os } from '@orpc/server'
import { EmailDeliveryDelayedEventSchema } from '../components'

export const postEmailDeliveryDelayed = os
  .route({
    method: 'POST',
    path: '/email.delivery_delayed',
    tags: ['Webhook Events'],
    summary: 'Email delivery delayed',
    description:
      "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue.",
    successStatus: 201,
  })
  .input(EmailDeliveryDelayedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
