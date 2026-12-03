import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.setConversationPrefs'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
