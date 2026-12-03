import { os } from '@orpc/server'
import * as z from 'zod'

export const postDocumentsRemoveUser = os
  .route({
    method: 'POST',
    path: '/documents.remove_user',
    tags: ['Documents'],
    summary: 'Remove a document user',
    description: 'This method allows you to remove a user membership from the specified document.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      userId: z.uuid(),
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
