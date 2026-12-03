import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        channel: DefsChannelSchema,
        message: ObjsMessageSchema,
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema,
      }),
      v.description('Schema for successful response of chat.postMessage method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
