import { os } from '@orpc/server'
import * as z from 'zod'

export const postCommentsAddReaction = os
  .route({
    method: 'POST',
    path: '/comments.add_reaction',
    tags: ['Comments'],
    summary: 'Add a reaction to a comment',
    description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
      emoji: z.string().meta({ description: 'A native emoji to react with, for example `😄`.' }),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
