import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsSetConversationPrefs = os
  .route({
    method: 'POST',
    path: '/admin.conversations.setConversationPrefs',
    tags: ['admin.conversations', 'admin'],
    description: 'Set the posting permissions for a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response of admin.conversations.setConversationPrefs',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
