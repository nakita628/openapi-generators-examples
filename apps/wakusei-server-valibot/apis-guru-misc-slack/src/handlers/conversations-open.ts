import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        already_open: v.optional(v.boolean()),
        channel: v.any(),
        no_op: v.optional(v.boolean()),
        ok: DefsOkTrueSchema,
      }),
      v.description(
        'Schema for successful response from conversations.open method when opening channels, ims, mpims',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
