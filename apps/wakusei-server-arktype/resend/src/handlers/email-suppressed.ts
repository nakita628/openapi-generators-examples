import { os } from '@orpc/server'
import { EmailSuppressedEventSchema } from '../components'

export const postEmailSuppressed = os
  .route({
    method: 'POST',
    path: '/email.suppressed',
    tags: ['Webhook Events'],
    summary: 'Email suppressed',
    description:
      "Occurs whenever the email is suppressed by Resend, such as when the recipient's address is on the account-level suppression list.",
    successStatus: 201,
  })
  .input(EmailSuppressedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
