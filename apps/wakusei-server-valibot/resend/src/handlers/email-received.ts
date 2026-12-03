import { os } from '@orpc/server'
import { EmailReceivedEventSchema } from '../components'

export const postEmailReceived = os
  .route({
    method: 'POST',
    path: '/email.received',
    tags: ['Webhook Events'],
    summary: 'Email received',
    description:
      'Occurs whenever Resend successfully receives an inbound email on a receiving domain.',
    successStatus: 201,
  })
  .input(EmailReceivedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
