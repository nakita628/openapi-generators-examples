import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.archive method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
