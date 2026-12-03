import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postConversationsArchive = os
  .route({
    method: 'POST',
    path: '/conversations.archive',
    tags: ['conversations'],
    description: 'Archives a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response conversations.archive method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
