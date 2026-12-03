import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the comment.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
