import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid').describe('Unique identifier for the comment.') }))
  .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
