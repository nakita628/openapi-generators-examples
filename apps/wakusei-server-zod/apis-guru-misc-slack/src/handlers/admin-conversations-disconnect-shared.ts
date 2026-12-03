import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsDisconnectShared = os
  .route({
    method: 'POST',
    path: '/admin.conversations.disconnectShared',
    tags: ['admin.conversations', 'admin'],
    description: 'Disconnect a connected channel from one or more workspaces.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({
        description: 'Schema for successful response of admin.conversations.disconnectShared',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
