import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCommentsDelete = os
  .route({
    method: 'POST',
    path: '/comments.delete',
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
