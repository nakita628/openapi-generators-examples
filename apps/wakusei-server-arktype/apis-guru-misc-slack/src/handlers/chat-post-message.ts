import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema, ObjsMessageSchema } from '../components'

export const postChatPostMessage = os
  .route({
    method: 'POST',
    path: '/chat.postMessage',
    tags: ['chat'],
    description: 'Sends a message to a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      channel: DefsChannelSchema,
      message: ObjsMessageSchema,
      ok: DefsOkTrueSchema,
      ts: DefsTsSchema,
      '+': 'reject',
    }).describe('Schema for successful response of chat.postMessage method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
