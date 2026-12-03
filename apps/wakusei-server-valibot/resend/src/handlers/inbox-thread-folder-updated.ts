import { os } from '@orpc/server'
import { InboxThreadFolderUpdatedEventSchema } from '../components'

export const postInboxThreadFolderUpdated = os
  .route({
    method: 'POST',
    path: '/inbox.thread.folder.updated',
    tags: ['Webhook Events'],
    summary: 'Inbox thread folder updated',
    description:
      'Occurs whenever a thread moved between folders. Moving a thread to a label can send both this event and `inbox.thread.labels.updated` for the same thread.',
    successStatus: 201,
  })
  .input(InboxThreadFolderUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
