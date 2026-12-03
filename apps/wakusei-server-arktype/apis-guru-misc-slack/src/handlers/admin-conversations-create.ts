import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ 'channel_id?': DefsChannelIdSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.create',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
