import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const postChatDelete = os
  .route({
    method: 'POST',
    path: '/chat.delete',
    tags: ['chat'],
    description: 'Deletes a message.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema })
      .meta({ description: 'Schema for successful response of chat.delete method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
