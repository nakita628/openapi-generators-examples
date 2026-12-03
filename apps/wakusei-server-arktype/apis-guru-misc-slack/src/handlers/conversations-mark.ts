import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response conversations.mark method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
