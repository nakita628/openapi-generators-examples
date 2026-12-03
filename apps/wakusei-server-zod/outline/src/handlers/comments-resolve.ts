import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

export const postCommentsResolve = os
  .route({
    method: 'POST',
    path: '/comments.resolve',
    tags: ['Comments'],
    summary: 'Resolve a comment',
    description:
      'Mark a comment thread as resolved. Resolved comments are hidden from the document by default and indicate that the discussion has been dealt with.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }))
  .output(
    z.object({
      data: CommentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
