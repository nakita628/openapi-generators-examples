import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postConversationsKick = os
  .route({
    method: 'POST',
    path: '/conversations.kick',
    tags: ['conversations'],
    description: 'Removes a user from a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response conversations.kick method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
