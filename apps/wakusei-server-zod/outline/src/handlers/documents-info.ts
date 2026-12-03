import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsInfo = os
  .route({
    method: 'POST',
    path: '/documents.info',
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description:
      'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        })
        .exactOptional(),
      shareId: z
        .uuid()
        .meta({
          description:
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        })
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
