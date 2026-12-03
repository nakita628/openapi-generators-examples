import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid').describe('Unique identifier for the comment.') }))
  .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
