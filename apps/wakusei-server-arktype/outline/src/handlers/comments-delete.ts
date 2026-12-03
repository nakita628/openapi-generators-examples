import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCommentsDelete = os
  .route({
    method: 'POST',
    path: '/comments.delete',
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
  })
  .input(type({ id: 'string.uuid' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
