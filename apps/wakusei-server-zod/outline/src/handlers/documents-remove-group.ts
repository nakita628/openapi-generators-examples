import { os } from '@orpc/server'
import * as z from 'zod'

export const postDocumentsRemoveGroup = os
  .route({
    method: 'POST',
    path: '/documents.remove_group',
    tags: ['Documents'],
    summary: 'Remove a group from a document',
    description: 'This method allows you to revoke all members in a group access to a document.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      groupId: z.uuid(),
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
