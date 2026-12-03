import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const postChatMeMessage = os
  .route({
    method: 'POST',
    path: '/chat.meMessage',
    tags: ['chat'],
    description: 'Share a me message into a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      'channel?': DefsChannelSchema,
      ok: DefsOkTrueSchema,
      'ts?': DefsTsSchema,
      '+': 'reject',
    }).describe('Schema for successful response from chat.meMessage method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
