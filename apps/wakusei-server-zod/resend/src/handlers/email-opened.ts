import { os } from '@orpc/server'
import { EmailOpenedEventSchema } from '../components'

export const postEmailOpened = os
  .route({
    method: 'POST',
    path: '/email.opened',
    tags: ['Webhook Events'],
    summary: 'Email opened',
    description:
      'Occurs whenever the recipient opened the email. Requires open tracking to be enabled.',
    successStatus: 201,
  })
  .input(EmailOpenedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
