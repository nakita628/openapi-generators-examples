import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postConversationsMark = os
  .route({
    method: 'POST',
    path: '/conversations.mark',
    tags: ['conversations'],
    description: 'Sets the read cursor in a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response conversations.mark method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
