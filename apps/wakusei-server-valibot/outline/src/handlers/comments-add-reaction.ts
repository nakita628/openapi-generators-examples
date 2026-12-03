import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCommentsAddReaction = os
  .route({
    method: 'POST',
    path: '/comments.add_reaction',
    tags: ['Comments'],
    summary: 'Add a reaction to a comment',
    description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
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
      emoji: v.pipe(v.string(), v.description('A native emoji to react with, for example `😄`.')),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
