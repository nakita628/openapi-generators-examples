import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postConversationsOpen = os
  .route({
    method: 'POST',
    path: '/conversations.open',
    tags: ['conversations'],
    description: 'Opens or resumes a direct message or multi-person direct message.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      'already_open?': 'boolean',
      channel: 'unknown',
      'no_op?': 'boolean',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe(
      'Schema for successful response from conversations.open method when opening channels, ims, mpims',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
