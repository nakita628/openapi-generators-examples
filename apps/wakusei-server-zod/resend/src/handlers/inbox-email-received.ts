import { os } from '@orpc/server'
import { InboxEmailReceivedEventSchema } from '../components'

export const postInboxEmailReceived = os
  .route({
    method: 'POST',
    path: '/inbox.email.received',
    tags: ['Webhook Events'],
    summary: 'Inbox email received',
    description:
      'Occurs whenever an inbound email was added to a thread. The `source` is always `system`.',
    successStatus: 201,
  })
  .input(InboxEmailReceivedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
