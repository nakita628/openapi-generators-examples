import { os } from '@orpc/server'
import { InboxEmailSentEventSchema } from '../components'

export const postInboxEmailSent = os
  .route({
    method: 'POST',
    path: '/inbox.email.sent',
    tags: ['Webhook Events'],
    summary: 'Inbox email sent',
    description:
      'Occurs whenever an outbound email was accepted for delivery and added to a thread. The `source` is always `system`. When the email comes from a draft, `inbox.draft.sent` is also sent, from the send call. The two events come from separate paths, so their delivery order is not fixed.',
    successStatus: 201,
  })
  .input(InboxEmailSentEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
