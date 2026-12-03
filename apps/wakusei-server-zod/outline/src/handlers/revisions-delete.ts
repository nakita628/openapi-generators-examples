import { os } from '@orpc/server'
import * as z from 'zod'

export const postRevisionsDelete = os
  .route({
    method: 'POST',
    path: '/revisions.delete',
    tags: ['Revisions'],
    summary: 'Delete a revision',
    description:
      'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
