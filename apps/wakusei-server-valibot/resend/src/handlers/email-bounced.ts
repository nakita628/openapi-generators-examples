import { os } from '@orpc/server'
import { EmailBouncedEventSchema } from '../components'

export const postEmailBounced = os
  .route({
    method: 'POST',
    path: '/email.bounced',
    tags: ['Webhook Events'],
    summary: 'Email bounced',
    description: "Occurs whenever the recipient's mail server permanently rejected the email.",
    successStatus: 201,
  })
  .input(EmailBouncedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
