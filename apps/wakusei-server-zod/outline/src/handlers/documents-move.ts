import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

export const postDocumentsMove = os
  .route({
    method: 'POST',
    path: '/documents.move',
    tags: ['Documents'],
    summary: 'Move a document',
    description:
      'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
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
      collectionId: z.uuid().exactOptional(),
      parentDocumentId: z.uuid().exactOptional(),
      index: z
        .number()
        .meta({ description: 'The position index in the collection structure' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          documents: z.array(DocumentSchema).exactOptional(),
          collections: z.array(CollectionSchema).exactOptional(),
        })
        .exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
