import { os } from '@orpc/server'
import { InboxThreadCreatedEventSchema } from '../components'

export const postInboxThreadCreated = os
  .route({
    method: 'POST',
    path: '/inbox.thread.created',
    tags: ['Webhook Events'],
    summary: 'Inbox thread created',
    description:
      'Occurs whenever the first email of a thread landed in an inbox, inbound or outbound. The `source` is always `system`, because the email pipeline sends this event, even when the API or an agent sent the email.',
    successStatus: 201,
  })
  .input(InboxThreadCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
