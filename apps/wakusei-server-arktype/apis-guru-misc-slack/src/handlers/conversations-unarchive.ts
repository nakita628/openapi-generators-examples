import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.unarchive method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
