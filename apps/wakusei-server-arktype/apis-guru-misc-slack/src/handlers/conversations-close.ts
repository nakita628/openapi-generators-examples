import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postConversationsClose = os
  .route({
    method: 'POST',
    path: '/conversations.close',
    tags: ['conversations'],
    description: 'Closes a direct message or multi-person direct message.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      'already_closed?': 'boolean',
      'no_op?': 'boolean',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response conversations.close method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
