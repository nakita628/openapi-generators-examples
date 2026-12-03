import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.setTopic method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
