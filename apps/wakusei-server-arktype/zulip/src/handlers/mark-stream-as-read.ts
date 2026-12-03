import { os } from '@orpc/server'
import { JsonSuccessSchema } from '../components'

export const postMarkStreamAsRead = os
  .route({
    method: 'POST',
    path: '/mark_stream_as_read',
    tags: ['messages'],
    summary: 'Mark messages in a channel as read',
    description:
      'Mark all the unread messages in a channel as read.\n\n**Changes**: Deprecated; clients should use the [update personal message\nflags for narrow](/api/update-message-flags-for-narrow) endpoint instead\nas this endpoint will be removed in a future release.\n',
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
