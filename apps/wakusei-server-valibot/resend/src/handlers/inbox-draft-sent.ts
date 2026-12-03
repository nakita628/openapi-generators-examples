import { os } from '@orpc/server'
import { InboxDraftSentEventSchema } from '../components'

export const postInboxDraftSent = os
  .route({
    method: 'POST',
    path: '/inbox.draft.sent',
    tags: ['Webhook Events'],
    summary: 'Inbox draft sent',
    description:
      'Occurs whenever a draft was sent. This event fires from the send call. `inbox.email.sent` follows once the email is accepted for delivery.',
    successStatus: 201,
  })
  .input(InboxDraftSentEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
