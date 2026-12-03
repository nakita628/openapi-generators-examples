import { os } from '@orpc/server'
import * as v from 'valibot'
import { CommentSchema, PolicySchema } from '../components'

export const postCommentsInfo = os
  .route({
    method: 'POST',
    path: '/comments.info',
    tags: ['Comments'],
    summary: 'Retrieve a comment',
    description: 'Retrieve a comment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeAnchorText: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Include the document text that the comment is anchored to, if any, in the response.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
