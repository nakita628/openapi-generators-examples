import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({
        channel: DefsChannelSchema,
        message: ObjsMessageSchema,
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema,
      })
      .meta({ description: 'Schema for successful response of chat.postMessage method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
