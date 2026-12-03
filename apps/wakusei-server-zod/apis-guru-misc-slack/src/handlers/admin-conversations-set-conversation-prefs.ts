import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({
        description: 'Schema for successful response of admin.conversations.setConversationPrefs',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
