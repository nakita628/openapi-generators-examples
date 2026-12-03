import { os } from '@orpc/server'
import * as z from 'zod'
import { NavigationNodeSchema } from '../components'

export const postDocumentsDocuments = os
  .route({
    method: 'POST',
    path: '/documents.documents',
    tags: ['Documents'],
    summary: "Retrieve a document's child structure",
    description:
      'This method returns the nested document structure (tree) for the children of the specified document.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
    }),
  )
  .output(z.object({ data: NavigationNodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
