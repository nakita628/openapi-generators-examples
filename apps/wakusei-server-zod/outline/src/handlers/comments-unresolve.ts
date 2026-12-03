import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

export const postCommentsUnresolve = os
  .route({
    method: 'POST',
    path: '/comments.unresolve',
    tags: ['Comments'],
    summary: 'Unresolve a comment',
    description:
      'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }))
  .output(
    z.object({
      data: CommentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
