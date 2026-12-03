import { os } from '@orpc/server'
import { InboxDeletedEventSchema } from '../components'

export const postInboxDeleted = os
  .route({
    method: 'POST',
    path: '/inbox.deleted',
    tags: ['Webhook Events'],
    summary: 'Inbox deleted',
    description: 'Occurs whenever an inbox was deleted. The payload carries only the inbox ID.',
    successStatus: 201,
  })
  .input(InboxDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
