import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postChatUnfurl = os
  .route({
    method: 'POST',
    path: '/chat.unfurl',
    tags: ['chat'],
    description: 'Provide custom unfurl behavior for user-posted URLs',
    successDescription: 'Typical, minimal success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from chat.unfurl method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
