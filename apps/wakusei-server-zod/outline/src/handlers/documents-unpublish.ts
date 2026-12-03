import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsUnpublish = os
  .route({
    method: 'POST',
    path: '/documents.unpublish',
    tags: ['Documents'],
    summary: 'Unpublish a document',
    description:
      'Unpublishing a document moves it back to a draft status and out of the collection.',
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
      detach: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to detach the document from the collection' })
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
