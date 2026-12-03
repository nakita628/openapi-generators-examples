import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postConversationsUnarchive = os
  .route({
    method: 'POST',
    path: '/conversations.unarchive',
    tags: ['conversations'],
    description: 'Reverses conversation archival.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.unarchive method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
