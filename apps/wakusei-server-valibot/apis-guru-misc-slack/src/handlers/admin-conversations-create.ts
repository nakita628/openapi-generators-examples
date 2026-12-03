import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

export const postAdminConversationsCreate = os
  .route({
    method: 'POST',
    path: '/admin.conversations.create',
    tags: ['admin.conversations', 'admin'],
    description: 'Create a public or private channel-based conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ channel_id: v.optional(DefsChannelIdSchema), ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.create'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
