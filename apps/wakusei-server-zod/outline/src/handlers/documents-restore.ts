import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsRestore = os
  .route({
    method: 'POST',
    path: '/documents.restore',
    tags: ['Documents'],
    summary: 'Restore a document',
    description:
      'If a document has been archived or deleted, it can be restored. Optionally a revision can be passed to restore the document to a previous point in time.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      collectionId: z
        .uuid()
        .meta({ description: 'Identifier for the collection to restore the document to.' })
        .exactOptional(),
      revisionId: z
        .uuid()
        .meta({ description: 'Identifier for the revision to restore to.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: DocumentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
