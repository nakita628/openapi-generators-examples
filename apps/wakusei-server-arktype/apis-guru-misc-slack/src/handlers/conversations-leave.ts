import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postConversationsLeave = os
  .route({
    method: 'POST',
    path: '/conversations.leave',
    tags: ['conversations'],
    description: 'Leaves a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ 'not_in_channel?': 'true', ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.leave method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
