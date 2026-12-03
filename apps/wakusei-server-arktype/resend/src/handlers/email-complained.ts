import { os } from '@orpc/server'
import { EmailComplainedEventSchema } from '../components'

export const postEmailComplained = os
  .route({
    method: 'POST',
    path: '/email.complained',
    tags: ['Webhook Events'],
    summary: 'Email complained',
    description:
      'Occurs whenever the email was successfully delivered, but the recipient marked it as spam.',
    successStatus: 201,
  })
  .input(EmailComplainedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
