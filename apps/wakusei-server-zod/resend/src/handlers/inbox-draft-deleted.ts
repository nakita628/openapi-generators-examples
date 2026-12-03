import { os } from '@orpc/server'
import { InboxDraftDeletedEventSchema } from '../components'

export const postInboxDraftDeleted = os
  .route({
    method: 'POST',
    path: '/inbox.draft.deleted',
    tags: ['Webhook Events'],
    summary: 'Inbox draft deleted',
    description:
      'Occurs whenever a draft was discarded. The draft is already gone, so the payload has no `draft` object.',
    successStatus: 201,
  })
  .input(InboxDraftDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
