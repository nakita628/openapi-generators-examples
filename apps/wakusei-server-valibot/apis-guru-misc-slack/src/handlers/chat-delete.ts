import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
      v.description('Schema for successful response of chat.delete method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
