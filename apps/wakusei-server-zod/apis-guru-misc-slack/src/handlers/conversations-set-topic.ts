import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsSetTopic = os
  .route({
    method: 'POST',
    path: '/conversations.setTopic',
    tags: ['conversations'],
    description: 'Sets the topic for a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.setTopic method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
