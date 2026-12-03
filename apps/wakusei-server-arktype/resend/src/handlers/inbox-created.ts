import { os } from '@orpc/server'
import { InboxCreatedEventSchema } from '../components'

export const postInboxCreated = os
  .route({
    method: 'POST',
    path: '/inbox.created',
    tags: ['Webhook Events'],
    summary: 'Inbox created',
    description: 'Occurs whenever an inbox was created.',
    successStatus: 201,
  })
  .input(InboxCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
