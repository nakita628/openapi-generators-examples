import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        already_closed: v.optional(v.boolean()),
        no_op: v.optional(v.boolean()),
        ok: DefsOkTrueSchema,
      }),
      v.description('Schema for successful response conversations.close method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
