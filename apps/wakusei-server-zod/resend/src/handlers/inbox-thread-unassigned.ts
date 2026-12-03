import { os } from '@orpc/server'
import { InboxThreadUnassignedEventSchema } from '../components'

export const postInboxThreadUnassigned = os
  .route({
    method: 'POST',
    path: '/inbox.thread.unassigned',
    tags: ['Webhook Events'],
    summary: 'Inbox thread unassigned',
    description: 'Occurs whenever a thread was unassigned.',
    successStatus: 201,
  })
  .input(InboxThreadUnassignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
