import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postChatUpdate = os
  .route({
    method: 'POST',
    path: '/chat.update',
    tags: ['chat'],
    description: 'Updates a message.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      channel: 'string',
      message: type({
        'attachments?': type(type({})).array(),
        'blocks?': type({}),
        text: 'string',
      }),
      ok: DefsOkTrueSchema,
      text: 'string',
      ts: 'string',
      '+': 'reject',
    }).describe('Schema for successful response of chat.update method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
