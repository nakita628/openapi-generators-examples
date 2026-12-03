import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsRename = os
  .route({
    method: 'POST',
    path: '/conversations.rename',
    tags: ['conversations'],
    description: 'Renames a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.rename method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
