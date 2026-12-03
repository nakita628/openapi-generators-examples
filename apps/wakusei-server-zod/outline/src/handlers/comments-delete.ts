import { os } from '@orpc/server'
import * as z from 'zod'

export const postCommentsDelete = os
  .route({
    method: 'POST',
    path: '/comments.delete',
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
