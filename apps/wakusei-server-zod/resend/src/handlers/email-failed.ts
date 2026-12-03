import { os } from '@orpc/server'
import { EmailFailedEventSchema } from '../components'

export const postEmailFailed = os
  .route({
    method: 'POST',
    path: '/email.failed',
    tags: ['Webhook Events'],
    summary: 'Email failed',
    description:
      'Occurs whenever the email failed to send due to an error such as invalid recipients, API key problems, domain verification issues, email quota limits, or other sending failures.',
    successStatus: 201,
  })
  .input(EmailFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
