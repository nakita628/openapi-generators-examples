import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsInvite = os
  .route({
    method: 'POST',
    path: '/conversations.invite',
    tags: ['conversations'],
    description: 'Invites users to a channel.',
    successDescription: 'Typical success response when an invitation is extended',
  })
  .output(
    z
      .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.invite method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
