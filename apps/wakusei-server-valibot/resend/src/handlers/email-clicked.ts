import { os } from '@orpc/server'
import { EmailClickedEventSchema } from '../components'

export const postEmailClicked = os
  .route({
    method: 'POST',
    path: '/email.clicked',
    tags: ['Webhook Events'],
    summary: 'Email clicked',
    description:
      'Occurs whenever the recipient clicks on an email link. Requires click tracking to be enabled.',
    successStatus: 201,
  })
  .input(EmailClickedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
