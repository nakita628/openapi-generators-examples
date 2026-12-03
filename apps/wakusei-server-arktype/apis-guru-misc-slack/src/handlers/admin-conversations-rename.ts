import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsRename = os
  .route({
    method: 'POST',
    path: '/admin.conversations.rename',
    tags: ['admin.conversations', 'admin'],
    description: 'Rename a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.rename',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
