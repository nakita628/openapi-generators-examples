import { os } from '@orpc/server'
import { InboxThreadAssignedEventSchema } from '../components'

export const postInboxThreadAssigned = os
  .route({
    method: 'POST',
    path: '/inbox.thread.assigned',
    tags: ['Webhook Events'],
    summary: 'Inbox thread assigned',
    description: 'Occurs whenever a thread was assigned or reassigned.',
    successStatus: 201,
  })
  .input(InboxThreadAssignedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
