import { os } from '@orpc/server'
import { EmailDeliveredEventSchema } from '../components'

export const postEmailDelivered = os
  .route({
    method: 'POST',
    path: '/email.delivered',
    tags: ['Webhook Events'],
    summary: 'Email delivered',
    description:
      "Occurs whenever Resend successfully delivered the email to the recipient's mail server.",
    successStatus: 201,
  })
  .input(EmailDeliveredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
