import { os } from '@orpc/server'
import { InboxThreadLabelsUpdatedEventSchema } from '../components'

export const postInboxThreadLabelsUpdated = os
  .route({
    method: 'POST',
    path: '/inbox.thread.labels.updated',
    tags: ['Webhook Events'],
    summary: 'Inbox thread labels updated',
    description:
      'Occurs whenever labels were applied to or removed from a thread. One event lists every label that one request added to or removed from the thread. A request that changes no label sends no event. Deleting a label does not send this event for the threads that had it.',
    successStatus: 201,
  })
  .input(InboxThreadLabelsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
