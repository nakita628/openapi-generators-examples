import { os } from '@orpc/server'
import * as z from 'zod'

export const postCollectionsRemoveUser = os
  .route({
    method: 'POST',
    path: '/collections.remove_user',
    tags: ['Collections'],
    summary: 'Remove a collection user',
    description: 'This method allows you to remove a user from the specified collection.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user to remove from the collection' }),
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
