import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsInvite = os
  .route({
    method: 'POST',
    path: '/admin.conversations.invite',
    tags: ['admin.conversations', 'admin'],
    description: 'Invite a user to a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.invite',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
