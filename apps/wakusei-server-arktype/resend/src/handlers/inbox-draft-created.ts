import { os } from '@orpc/server'
import { InboxDraftCreatedEventSchema } from '../components'

export const postInboxDraftCreated = os
  .route({
    method: 'POST',
    path: '/inbox.draft.created',
    tags: ['Webhook Events'],
    summary: 'Inbox draft created',
    description: 'Occurs whenever a draft was created, standalone or reply.',
    successStatus: 201,
  })
  .input(InboxDraftCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
