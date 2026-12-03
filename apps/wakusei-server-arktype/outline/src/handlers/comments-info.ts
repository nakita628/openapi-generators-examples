import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: 'string.uuid',
      'includeAnchorText?': type('boolean').describe(
        'Include the document text that the comment is anchored to, if any, in the response.',
      ),
    }),
  )
  .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
