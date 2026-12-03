import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ not_in_channel: v.optional(v.literal(true)), ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.leave method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
