import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsDelete = os
  .route({
    method: 'POST',
    path: '/admin.conversations.delete',
    tags: ['admin.conversations', 'admin'],
    description: 'Delete a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.delete',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
