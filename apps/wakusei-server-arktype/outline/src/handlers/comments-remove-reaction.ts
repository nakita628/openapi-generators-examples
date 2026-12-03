import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCommentsRemoveReaction = os
  .route({
    method: 'POST',
    path: '/comments.remove_reaction',
    tags: ['Comments'],
    summary: 'Remove a reaction from a comment',
    description:
      'Remove an emoji reaction that the authenticated user previously added to a comment.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
