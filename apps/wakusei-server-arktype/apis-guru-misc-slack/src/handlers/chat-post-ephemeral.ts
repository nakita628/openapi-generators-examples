import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from chat.postEphemeral method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
