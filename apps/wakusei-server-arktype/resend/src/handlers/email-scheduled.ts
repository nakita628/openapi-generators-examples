import { os } from '@orpc/server'
import { EmailScheduledEventSchema } from '../components'

export const postEmailScheduled = os
  .route({
    method: 'POST',
    path: '/email.scheduled',
    tags: ['Webhook Events'],
    summary: 'Email scheduled',
    description: 'Occurs whenever the email is scheduled to be sent.',
    successStatus: 201,
  })
  .input(EmailScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
