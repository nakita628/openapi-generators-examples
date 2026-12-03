import { os } from '@orpc/server'
import { InboxDraftUpdatedEventSchema } from '../components'

export const postInboxDraftUpdated = os
  .route({
    method: 'POST',
    path: '/inbox.draft.updated',
    tags: ['Webhook Events'],
    summary: 'Inbox draft updated',
    description: 'Occurs whenever a draft was edited.',
    successStatus: 201,
  })
  .input(InboxDraftUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
