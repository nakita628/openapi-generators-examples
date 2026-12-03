import { os } from '@orpc/server'
import * as z from 'zod'

export const postStarsDelete = os
  .route({
    method: 'POST',
    path: '/stars.delete',
    tags: ['Stars'],
    summary: 'Delete a star',
    description:
      "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
