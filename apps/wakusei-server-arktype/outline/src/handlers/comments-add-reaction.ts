import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCommentsAddReaction = os
  .route({
    method: 'POST',
    path: '/comments.add_reaction',
    tags: ['Comments'],
    summary: 'Add a reaction to a comment',
    description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the comment.'),
      emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
