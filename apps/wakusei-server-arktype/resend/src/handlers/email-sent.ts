import { os } from '@orpc/server'
import { EmailSentEventSchema } from '../components'

export const postEmailSent = os
  .route({
    method: 'POST',
    path: '/email.sent',
    tags: ['Webhook Events'],
    summary: 'Email sent',
    description:
      "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server.",
    successStatus: 201,
  })
  .input(EmailSentEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
