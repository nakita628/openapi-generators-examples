import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.rename method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
