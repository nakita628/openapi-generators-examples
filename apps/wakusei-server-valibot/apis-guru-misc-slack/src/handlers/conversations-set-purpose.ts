import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsSetPurpose = os
  .route({
    method: 'POST',
    path: '/conversations.setPurpose',
    tags: ['conversations'],
    description: 'Sets the purpose for a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.setPurpose method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
