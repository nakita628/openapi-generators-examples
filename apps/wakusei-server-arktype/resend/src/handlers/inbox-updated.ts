import { os } from '@orpc/server'
import { InboxUpdatedEventSchema } from '../components'

export const postInboxUpdated = os
  .route({
    method: 'POST',
    path: '/inbox.updated',
    tags: ['Webhook Events'],
    summary: 'Inbox updated',
    description: 'Occurs whenever the settings of an inbox changed.',
    successStatus: 201,
  })
  .input(InboxUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
