import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
      emoji: z
        .string()
        .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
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
