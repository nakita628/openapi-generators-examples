import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsDuplicate = os
  .route({
    method: 'POST',
    path: '/documents.duplicate',
    tags: ['Documents'],
    summary: 'Duplicate a document',
    description:
      'This method allows you to duplicate an existing document and optionally all of its child documents.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      title: z
        .string()
        .max(100)
        .meta({ description: 'New title for the duplicated document' })
        .exactOptional(),
      recursive: z
        .boolean()
        .meta({ description: 'Whether child documents should also be duplicated' })
        .exactOptional(),
      publish: z
        .boolean()
        .meta({ description: 'Whether the new document should be published' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({ description: 'Identifier for the collection the document should be copied to' })
        .exactOptional(),
      parentDocumentId: z
        .uuid()
        .meta({
          description: 'Identifier for the parent document the document should be copied to',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({ documents: z.array(DocumentSchema).exactOptional() }).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
