import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsUnarchive = os
  .route({
    method: 'POST',
    path: '/admin.conversations.unarchive',
    tags: ['admin.conversations', 'admin'],
    description: 'Unarchive a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.unarchive',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
