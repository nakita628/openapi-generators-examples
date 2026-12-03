import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsCreate = os
  .route({
    method: 'POST',
    path: '/conversations.create',
    tags: ['conversations'],
    description: 'Initiates a public or private channel-based conversation',
    successDescription:
      'If successful, the command returns a rather stark [conversation object](/types/conversation)',
  })
  .output(
    v.pipe(
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response conversations.create method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
