import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommentSchema, PolicySchema } from '../components'

export const postCommentsUpdate = os
  .route({
    method: 'POST',
    path: '/comments.update',
    tags: ['Comments'],
    summary: 'Update a comment',
    description: 'Update a comment, either `data` or `text` is required.',
  })
  .input(
    type({
      id: 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
    }),
  )
  .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
