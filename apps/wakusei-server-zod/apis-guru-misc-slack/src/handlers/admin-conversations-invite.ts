import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response of admin.conversations.invite' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
