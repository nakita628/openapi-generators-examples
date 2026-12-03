import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTsSchema } from '../components'

export const postChatPostEphemeral = os
  .route({
    method: 'POST',
    path: '/chat.postEphemeral',
    tags: ['chat'],
    description: 'Sends an ephemeral message to a user in a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from chat.postEphemeral method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
